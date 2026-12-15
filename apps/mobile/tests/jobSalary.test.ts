import { expect, it } from "vitest";
import { salaryAmount, salaryLabel, salaryRange } from "../src/shared/utils/jobSalary";

it("lit un montant mensuel saisi avec ou sans espaces", testAmount);
it("exige un minimum et un maximum", testRequired);
it("refuse une fourchette inversée ou illisible", testInvalid);
it("écrit la fourchette en francs CFA par mois", testLabel);

function testAmount() {
  expect(salaryAmount("250000")).toBe(250000);
  expect(salaryAmount(" 1 200 000 ")).toBe(1200000);
  expect(salaryAmount("")).toBeNull();
}

function testRequired() {
  expect(salaryRange("200000", "")).toBeNull();
  expect(salaryRange("", "300000")).toBeNull();
  expect(salaryRange("200 000", "300 000")).toEqual({ min: 200000, max: 300000 });
}

function testInvalid() {
  expect(salaryRange("300000", "200000")).toBeNull();
  expect(salaryRange("deux cents", "300000")).toBeNull();
  expect(salaryRange("0", "300000")).toBeNull();
  expect(salaryRange("12,5", "300000")).toBeNull();
  expect(salaryRange("1000", "1000000000")).toBeNull();
}

function testLabel() {
  expect(salaryLabel({ min: 350000, max: 450000 })).toBe("350k-450k FCFA/mois");
  expect(salaryLabel({ min: 250000, max: 250000 })).toBe("250k FCFA/mois");
  expect(salaryLabel({ min: 82500, max: 1200000 })).toBe("82,5k-1,2M FCFA/mois");
  expect(salaryLabel({ min: 900, max: 1000000 })).toBe("900-1M FCFA/mois");
  expect(salaryLabel(undefined)).toBe("");
}
