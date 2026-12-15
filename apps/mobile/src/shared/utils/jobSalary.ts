import type { SalaryRange } from "../types";

const salaryPattern = /^\d+$/;
const salaryCeiling = 100_000_000;

/** Monthly amount in FCFA, or null when empty, unreadable or out of bounds. */
export function salaryAmount(raw: string): number | null {
  const value = raw.replace(/\s/g, "");
  if (!salaryPattern.test(value)) return null;
  const amount = Number(value);
  return amount > 0 && amount <= salaryCeiling ? amount : null;
}

/** Salary range of an offer, or null unless both bounds are read and in order. */
export function salaryRange(minRaw: string, maxRaw: string): SalaryRange | null {
  const min = salaryAmount(minRaw);
  const max = salaryAmount(maxRaw);
  if (min === null || max === null || min > max) return null;
  return { min, max };
}

const units = [
  { size: 1_000_000, suffix: "M" },
  { size: 1_000, suffix: "k" },
];

function short(amount: number): string {
  const unit = units.find((item) => amount >= item.size);
  if (!unit) return String(amount);
  const value = Math.round((amount / unit.size) * 10) / 10;
  return `${String(value).replace(".", ",")}${unit.suffix}`;
}

/** Range shown on the offer in short form, such as 350k-450k; empty when missing. */
export function salaryLabel(range: SalaryRange | null | undefined): string {
  if (!range) return "";
  if (range.min === range.max) return `${short(range.min)} FCFA/mois`;
  return `${short(range.min)}-${short(range.max)} FCFA/mois`;
}
