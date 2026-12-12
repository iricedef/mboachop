const groups = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

// Validate FCFA
export const isFcfa = (amount: number): boolean =>
  Number.isSafeInteger(amount) && amount >= 0;

// Format FCFA
export function formatFcfa(amount: number): string {
  if (!isFcfa(amount)) {
    throw new RangeError(`${amount} is not a whole FCFA amount`);
  }

  return `${groups.format(amount)}\u00A0FCFA`;
}