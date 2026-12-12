
export interface Priced {
  readonly name: string;
  readonly priceFcfa: number;
}

const byPrice = (a: Priced, b: Priced): number =>
  a.priceFcfa - b.priceFcfa;

export const label = ({ name, priceFcfa }: Priced): string =>
  `${name} (${priceFcfa})`;

export function cheapestFirst(items: readonly Priced[]): [Priced, Priced[]] {
  const [cheapest, ...others] = [...items].sort(byPrice);
  if (cheapest === undefined) throw new RangeError("no items");
  return [cheapest, others];
}

export const withPrice = (item: Priced, priceFcfa: number): Priced =>
  ({ ...item, priceFcfa });

export class PriceList implements Iterable<Priced> {
  #items: Priced[] = [];

  add(item: Priced): this {
    this.#items = [...this.#items, item];
    return this;
  }

  *[Symbol.iterator](): Iterator<Priced> {
    yield* [...this.#items].sort(byPrice);
  }
}

export function totalOf(items: Iterable<Priced>): number {
  let total = 0;
  for (const { priceFcfa } of items) total += priceFcfa;
  return total;
}
