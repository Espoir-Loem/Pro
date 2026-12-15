import { expect, it } from "vitest";
import { keyboardDuration, keyboardEvents, keyboardLift } from "../src/shared/utils/keyboard";

it("suit le clavier avant son mouvement sur iOS", () => {
  expect(keyboardEvents("ios").show).toBe("keyboardWillShow");
  expect(keyboardEvents("android").hide).toBe("keyboardDidHide");
});

it("soulève le champ de la hauteur du clavier moins la zone sûre", () => {
  expect(keyboardLift(320, 34)).toBe(286);
  expect(keyboardLift(0, 34)).toBe(0);
});

it("reprend la durée du système", () => {
  expect(keyboardDuration(180)).toBe(180);
  expect(keyboardDuration(0)).toBe(250);
  expect(keyboardDuration(undefined)).toBe(250);
});
