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

function grouped(amount: number): string {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/** Range shown on the offer, grouped by thousands; empty when missing. */
export function salaryLabel(range: SalaryRange | null | undefined): string {
  if (!range) return "";
  if (range.min === range.max) return `${grouped(range.min)} FCFA / mois`;
  return `${grouped(range.min)} à ${grouped(range.max)} FCFA / mois`;
}
