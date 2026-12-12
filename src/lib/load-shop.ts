import { z } from "zod";
import type { Product } from "../model/catalogue.ts";
import { ProductSchema, StoredOrderSchema } from "../model/schemas.ts";
import type { StoredOrder } from "../model/schemas.ts";
import { fetchJson, HttpError, InvalidBodyError } from "./fetch-json.ts";

export const PRODUCTS_URL = "/data/products.json";
export const ORDERS_URL = "/data/orders.json";

// Types
export interface Shop {
  products: Product[];
  orders: StoredOrder[];
}

export type Problem = "network" | "http" | "invalid";

export type Loaded<T> =
  | { ok: true; data: T }
  | { ok: false; problem: Problem; message: string };

// Load products and orders
export async function loadShop(
  fetchFn: typeof fetch = fetch,
): Promise<Loaded<Shop>> {
  try {
    const [products, orders] = await Promise.all([
      fetchJson(PRODUCTS_URL, z.array(ProductSchema), fetchFn),
      fetchJson(ORDERS_URL, z.array(StoredOrderSchema), fetchFn),
    ]);

    return { ok: true, data: { products, orders } };
  } catch (error) {
    return { ok: false, problem: classify(error), message: String(error) };
  }
}

// Classify errors
function classify(error: unknown): Problem {
  if (error instanceof HttpError) return "http";
  if (error instanceof InvalidBodyError) return "invalid";
  if (error instanceof TypeError) return "network";
  throw error;
}