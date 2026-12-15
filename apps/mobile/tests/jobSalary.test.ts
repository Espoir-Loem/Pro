import { expect, it } from "vitest";
import { salaryAmount, salaryLabel, salaryValid } from "../src/shared/utils/jobSalary";

it("lit un montant mensuel saisi avec ou sans espaces", testAmount);
it("accepte un salaire vide, à négocier", testEmpty);
it("refuse un montant qui n'est pas un nombre entier positif", testInvalid);
it("écrit le montant en francs CFA par mois", testLabel);

function testAmount() {
  expect(salaryAmount("250000")).toBe(250000);
  expect(salaryAmount(" 1 200 000 ")).toBe(1200000);
}

function testEmpty() {
  expect(salaryValid("  ")).toBe(true);
  expect(salaryAmount("")).toBeNull();
}

function testInvalid() {
  expect(salaryValid("deux cents")).toBe(false);
  expect(salaryValid("0")).toBe(false);
  expect(salaryValid("12,5")).toBe(false);
  expect(salaryValid("1000000000")).toBe(false);
}

function testLabel() {
  expect(salaryLabel(250000)).toBe("250 000 FCFA / mois");
  expect(salaryLabel(1200000)).toBe("1 200 000 FCFA / mois");
  expect(salaryLabel(null)).toBe("Salaire à négocier");
}
