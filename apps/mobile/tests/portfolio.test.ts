import { expect, it } from "vitest";
import { portfolioOf } from "../src/shared/utils/portfolio";

it("donne les réalisations et le parcours d'un compte décrit", testKnown);
it("replie sur une couverture neutre sans réalisation", testUnknown);

function testKnown() {
  const portfolio = portfolioOf("a-espoir");
  expect(portfolio.works.length).toBeGreaterThan(0);
  expect(portfolio.experiences[0]?.current).toBe(true);
}

function testUnknown() {
  expect(portfolioOf("a-inconnu")).toEqual({
    cover: "dark-desk",
    headline: "",
    works: [],
    experiences: [],
  });
}
