import { expect, it, vi } from "vitest";

vi.mock("../src/shared/data/feedSounds", () => ({
  feedSounds: { rnb: { id: "rnb", title: "RnB", artist: "Arulo", source: 7 } },
  videoSounds: { v2: "rnb" },
}));

const { soundLine, soundOf, visibleKey } = await import("../src/shared/utils/feedSound");

it("pose un son sur une vidéo d'exemple", () => {
  expect(soundOf("v2")?.title).toBe("RnB");
  expect(soundOf("v1")).toBeNull();
});

it("affiche le son ou le son original de l'auteur", () => {
  expect(soundLine(soundOf("v2"), "Serge")).toBe("RnB · Arulo");
  expect(soundLine(null, "Serge")).toBe("Son original · Serge");
});

it("garde la page visible", () => {
  const tokens = [
    { key: "a", isViewable: false },
    { key: "b", isViewable: true },
  ];
  expect(visibleKey(tokens)).toBe("b");
  expect(visibleKey([])).toBeNull();
});
