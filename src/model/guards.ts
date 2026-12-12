
import { ORDER_STATUSES, type OrderStatus } from "./orders.ts";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === "string" &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function readStatus(json: string): OrderStatus {
  const data: unknown = JSON.parse(json);

  if (!isRecord(data) || !("status" in data)) {
    throw new TypeError("not an object with a status");
  }

  if (!isOrderStatus(data.status)) {
    throw new TypeError(`unknown status ${JSON.stringify(data.status)}`);
  }

  return data.status;
}
