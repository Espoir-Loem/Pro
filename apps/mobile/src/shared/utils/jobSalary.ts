const salaryPattern = /^\d+$/;
const salaryMax = 100_000_000;

function digits(raw: string): string {
  return raw.replace(/\s/g, "");
}

/** Whether a monthly salary entry is empty, to negotiate, or a whole positive amount. */
export function salaryValid(raw: string): boolean {
  const value = digits(raw);
  if (value.length === 0) return true;
  if (!salaryPattern.test(value)) return false;
  const amount = Number(value);
  return amount > 0 && amount <= salaryMax;
}

/** Monthly amount in FCFA, or null when left empty or unreadable. */
export function salaryAmount(raw: string): number | null {
  const value = digits(raw);
  return value.length > 0 && salaryValid(value) ? Number(value) : null;
}

/** Amount shown on the offer, grouped by thousands. */
export function salaryLabel(amount: number | null): string {
  if (amount === null) return "Salaire à négocier";
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped} FCFA / mois`;
}
