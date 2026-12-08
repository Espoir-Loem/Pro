import { expect, it } from "vitest";
import { pathOfTab, tabOfPath } from "../src/shared/utils/routes";

it("fait l'aller-retour entre onglet et route", testRoundTrip);
it("retombe sur le fil pour une route ou un onglet inconnu", testFallback);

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
