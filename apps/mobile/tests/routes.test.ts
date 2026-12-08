import { expect, it } from "vitest";
import { isSecondaryPath, pathOfTab, secondaryTitle, tabOfPath } from "../src/shared/utils/routes";

it("fait l'aller-retour entre onglet et route", testRoundTrip);
it("retombe sur le fil pour une route ou un onglet inconnu", testFallback);
it("reconnaît les routes secondaires", testSecondary);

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

function testSecondary() {
  expect(isSecondaryPath("/chat")).toBe(true);
  expect(isSecondaryPath("/job")).toBe(false);
  expect(secondaryTitle("/chat")).toBe("Chat");
  expect(secondaryTitle("/job")).toBe("");
}
