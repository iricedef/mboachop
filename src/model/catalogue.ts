
import { formatFcfa } from "../lib/money.ts";

// Scalar types
export type Money = number;
export type Datetime = string;
export type Portion = "SINGLE" | "DOUBLE" | "FAMILY";

export type MeasureUnit =
  | "KILOGRAM"
  | "GRAM"
  | "LITRE"
  | "PIECE"
  | "BUNCH"
  | "BASKET";

// ProductInterface in the GraphQL specification
interface Base {
  id: string;
  name: string;
  priceFcfa: Money;
  vendor_id: string;
  available: boolean;
  lastUpdated: Datetime;
}

export interface MealIngredient {
  ingredient_id: string;
  quantity: number;
  unit: MeasureUnit;
}

export interface Meal extends Base {
  type: "Meal";
  portion: Portion;
  ingredients: MealIngredient[];
  spicy: boolean;
  servedHot: boolean;
}

export interface Produce extends Base {
  type: "Produce";
  unit: MeasureUnit;
  origin: string | null;
  organic: boolean;
}

// Product union
export type Product = Meal | Produce;

// Labels for measurement units
const UNIT_LABEL: Record<MeasureUnit, string> = {
  KILOGRAM: "kg",
  GRAM: "g",
  LITRE: "litre",
  PIECE: "piece",
  BUNCH: "bunch",
  BASKET: "basket",
};

// Describe a product
export function describeProduct(product: Product): string {
  const price = formatFcfa(product.priceFcfa);

  switch (product.type) {
    case "Meal": {
      const spicy = product.spicy ? ", spicy" : "";
      return `${product.name} (${product.portion}${spicy}): ${price}`;
    }

    case "Produce": {
      const from = product.origin === null ? "" : `, ${product.origin}`;
      const unit = UNIT_LABEL[product.unit];
      return `${product.name} (per ${unit}${from}): ${price}`;
    }
  }
}
