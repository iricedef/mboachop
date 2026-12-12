import type { Product } from "../model/catalogue.ts";

// Constants
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 100;
export const MAX_LINES = 50;

// Types
export interface BasketLine {
  readonly productId: string;
  readonly quantity: number;
  readonly note?: string;
}

export type Basket = readonly BasketLine[];

export const emptyBasket: Basket = [];

export type BasketError =
  | "UNAVAILABLE"
  | "QUANTITY_OUT_OF_RANGE"
  | "TOO_MANY_LINES"
  | "NOT_IN_BASKET";

export type BasketResult =
  | { ok: true; basket: Basket }
  | { ok: false; error: BasketError };

// Helper functions
const ok = (basket: Basket): BasketResult => ({ ok: true, basket });

const fail = (error: BasketError): BasketResult => ({ ok: false, error });

// Validate quantity
export const isValidQuantity = (quantity: number): boolean =>
  Number.isInteger(quantity) &&
  quantity >= MIN_QUANTITY &&
  quantity <= MAX_QUANTITY;

// Add an item
export function addItem(
  basket: Basket,
  product: Product,
  quantity = 1,
): BasketResult {
  if (!product.available) return fail("UNAVAILABLE");
  if (!isValidQuantity(quantity)) return fail("QUANTITY_OUT_OF_RANGE");

  const line = basket.find((l) => l.productId === product.id);

  if (line) return setQuantity(basket, product.id, line.quantity + quantity);

  if (basket.length >= MAX_LINES) return fail("TOO_MANY_LINES");

  return ok([...basket, { productId: product.id, quantity }]);
}

// Update quantity
export function setQuantity(
  basket: Basket,
  productId: string,
  quantity: number,
): BasketResult {
  if (!basket.some((l) => l.productId === productId)) {
    return fail("NOT_IN_BASKET");
  }

  if (!isValidQuantity(quantity)) {
    return fail("QUANTITY_OUT_OF_RANGE");
  }

  return ok(
    basket.map((l) =>
      l.productId === productId ? { ...l, quantity } : l,
    ),
  );
}

// Remove an item
export const removeItem = (basket: Basket, productId: string): Basket =>
  basket.filter((l) => l.productId !== productId);