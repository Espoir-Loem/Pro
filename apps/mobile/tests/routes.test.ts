import { expect, it } from "vitest";
import { isSecondaryTab, pathOfTab, secondaryTitle, tabOfPath } from "../src/shared/utils/routes";

it("fait l'aller-retour entre onglet et route", testRoundTrip);
it("retombe sur le fil pour une route ou un onglet inconnu", testFallback);
it("reconnaît les routes secondaires", testSecondary);
it("reconnaît les onglets secondaires", testSecondaryTab);

function testRoundTrip() {
  expect(pathOfTab("job")).toBe("/job");
  expect(tabOfPath("/job")).toBe("job");
  expect(pathOfTab("feed")).toBe("/");
  expect(tabOfPath("/")).toBe("feed");
}

function testFallback() {
  expect(tabOfPath("/inconnu")).toBe("feed");
  expect(pathOfTab("add")).toBe("/");
}

function testSecondaryTab() {
  expect(isSecondaryTab("search")).toBe(true);
  expect(isSecondaryTab("chat")).toBe(true);
  expect(isSecondaryTab("job")).toBe(false);
}

function testSecondary() {
  expect(secondaryTitle("/chat")).toBe("Chat");
  expect(secondaryTitle("/job")).toBe("");
  expect(secondaryTitle("/person/Aline%20Mabiala")).toBe("Aline Mabiala");
  expect(secondaryTitle("/company/Atelier%20Kongo")).toBe("Atelier Kongo");
  expect(secondaryTitle("/search")).toBe("Search");
}
