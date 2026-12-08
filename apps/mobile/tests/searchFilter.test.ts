import { expect, it } from "vitest";
import { people } from "../src/shared/data";
import { allTrades, filterPeople } from "../src/shared/utils/searchFilter";

it("garde tous les profils sans filtre", testNoFilter);
it("filtre les profils par métier", testTradeFilter);
it("filtre les profils par recherche", testQueryFilter);
it("renvoie une liste vide sans correspondance", testNoMatch);

function testNoFilter() {
  expect(filterPeople(people, "", allTrades)).toHaveLength(people.length);
}

function testTradeFilter() {
  const couture = filterPeople(people, "", "Couture");
  expect(couture.length).toBeGreaterThan(0);
  expect(couture.every((person) => person.trade === "Couture")).toBe(true);
}

function testQueryFilter() {
  const kin = filterPeople(people, "kinshasa", allTrades);
  expect(kin.length).toBeGreaterThan(0);
  expect(kin.every((person) => person.city === "Kinshasa")).toBe(true);
  expect(filterPeople(people, "  ALINE  ", allTrades).map((person) => person.id)).toEqual(["p1"]);
}

function testNoMatch() {
  expect(filterPeople(people, "introuvable", allTrades)).toEqual([]);
}
