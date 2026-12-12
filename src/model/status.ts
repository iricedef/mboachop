import type { OrderStatus } from "./orders.ts";

// Check that every status is handled
export function assertNever(value: never): never {
  throw new Error(`unexpected value ${String(value)}`);
}

// Status labels
export function statusLabel(status: OrderStatus): string {
  switch (status) {
    case "created":
      return "Waiting for payment";
    case "paid":
      return "Paid, sent to the vendor";
    case "progress":
      return "Being prepared";
    case "dispatched":
      return "With the rider";
    case "delivered":
      return "Delivered";
    case "cancelled":
      return "Cancelled";
    default:
      return assertNever(status);
  }
}

// Order status progression
const NEXT: Record<OrderStatus, OrderStatus | null> = {
  created: "paid",
  paid: "progress",
  progress: "dispatched",
  dispatched: "delivered",
  delivered: null,
  cancelled: null,
};

export const nextStatus = (status: OrderStatus): OrderStatus | null =>
  NEXT[status];

// Cancellation rules
export const canCancel = (status: OrderStatus): boolean =>
  status === "created" || status === "paid" || status === "progress";