
import { loadShop } from "./lib/load-shop.ts";
import { formatFcfa } from "./lib/money.ts";
import {
  addItem,
  emptyBasket,
  removeItem,
  setQuantity,
  type Basket,
} from "./basket/basket.ts";
import { priceIndex, totals } from "./basket/totals.ts";
import type { Product } from "./model/catalogue.ts";
import { $ } from "./widget/dom.ts";
import { connectFocus } from "./widget/focus.ts";

const catalogue = $<HTMLElement>("#catalogue");
const basketLines = $<HTMLElement>("#basket-lines");
const basketHeading = $<HTMLElement>("#basket-title");
const status = $<HTMLElement>("#status");
const productTemplate = $<HTMLTemplateElement>("#product-template");
const basketTemplate = $<HTMLTemplateElement>("#basket-template");

let products: Product[] = [];
let basket: Basket = emptyBasket;
let filter = "all";

function announce(message: string) {
  status.textContent = message;
}

function renderCatalogue() {
  catalogue.replaceChildren();

  products
    .filter((product) => filter === "all" || product.type === filter)
    .forEach((product) => {
      const item = productTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;

      item.querySelector("[data-name]")!.textContent = product.name;
      item.querySelector("[data-price]")!.textContent = formatFcfa(product.priceFcfa);

      const form = item.querySelector("form")!;
      const button = form.querySelector("button")!;

      button.disabled = !product.available;

      if (!product.available) {
        button.textContent = "Unavailable";
      }

      form.addEventListener("submit", (event) => {
        event.preventDefault();

        const input = form.querySelector("input")!;
        const quantity = Number(input.value);

        const result = addItem(basket, product, quantity);

        if (!result.ok) {
          announce(`Could not add product: ${result.error}`);
          return;
        }

        basket = result.basket;
        renderBasket();
        announce(`${product.name} added to basket.`);
      });

      catalogue.append(item);
    });
}

function renderBasket() {
  basketLines.replaceChildren();

  basket.forEach((line) => {
    const product = products.find((item) => item.id === line.productId);
    if (!product) return;

    const item = basketTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;

    item.dataset.productId = product.id;
    item.querySelector("[data-name]")!.textContent = product.name;
    item.querySelector("[data-quantity]")!.textContent = `Quantity: ${line.quantity}`;
    item.querySelector("[data-line-total]")!.textContent =
      formatFcfa(product.priceFcfa * line.quantity);

    basketLines.append(item);
  });

  const result = totals(basket, priceIndex(products));

  $("#subtotal").textContent = formatFcfa(result.items);
  $("#delivery").textContent = formatFcfa(result.delivery);
  $("#total").textContent = formatFcfa(result.total);
}

document.querySelector('[role="toolbar"]')?.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-filter]");
  if (!target) return;

  filter = target.dataset.filter ?? "all";

  document.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button === target));
  });

  renderCatalogue();
});

basketLines.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLButtonElement>("button");
  if (!target) return;

  const item = target.closest<HTMLElement>("li");
  const productId = item?.dataset.productId;
  if (!productId) return;

  const line = basket.find((entry) => entry.productId === productId);
  if (!line) return;

  let removedIndex: number | null = null;

  if (target.dataset.action === "increase") {
    const result = setQuantity(basket, productId, line.quantity + 1);
    if (!result.ok) return announce(result.error);
    basket = result.basket;
  } else if (target.dataset.action === "decrease") {
    if (line.quantity === 1) return announce("Minimum quantity is 1.");
    const result = setQuantity(basket, productId, line.quantity - 1);
    if (!result.ok) return announce(result.error);
    basket = result.basket;
  } else if (target.dataset.action === "remove") {
    removedIndex = basket.findIndex(
      (entry) => entry.productId === productId,
    );

    basket = removeItem(basket, productId);
    announce("Product removed from basket.");
  }

  renderBasket();

  if (removedIndex !== null) {
    document.dispatchEvent(
      new CustomEvent("basketchange", {
        detail: { kind: "removed", index: removedIndex },
      }),
    );
  }
});

connectFocus(document.body, basketLines, basketHeading);

async function start() {
  const result = await loadShop();

  if (!result.ok) {
    announce(`Unable to load shop: ${result.message}`);
    return;
  }

  products = result.data.products;
  renderCatalogue();
  renderBasket();
}

start();
