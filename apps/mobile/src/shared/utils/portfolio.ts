import { portfolios } from "../data/portfolios";
import type { Portfolio } from "../types";

const emptyPortfolio: Portfolio = { cover: "dark-desk", headline: "", works: [], experiences: [] };

/** Portfolio of an account, or a neutral cover with no work for accounts not described yet. */
export function portfolioOf(accountId: string): Portfolio {
  return portfolios[accountId] ?? emptyPortfolio;
}
