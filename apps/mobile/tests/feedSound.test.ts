import { expect, it, vi } from "vitest";

vi.mock("../src/shared/data/feedSounds", () => {
  const recordedSounds: Record<string, string> = {};
  const registerVideoSound = (id: string, sound: string) => (recordedSounds[id] = sound);
  return {
    feedSounds: { rnb: { id: "rnb", title: "RnB", artist: "Arulo", source: 7 } },
    videoSounds: { v2: "rnb" },
    recordedSounds,
    registerVideoSound,
  };
});

const { soundLine, soundOf, visibleKey } = await import("../src/shared/utils/feedSound");

it("pose un son sur une vidéo d'exemple", () => {
  expect(soundOf("v2")?.title).toBe("RnB");
  expect(soundOf("v1")).toBeNull();
});

it("préfère le son choisi à la création sur le son d'exemple", async () => {
  const { registerVideoSound } = await import("../src/shared/data/feedSounds");
  registerVideoSound("v1", "rnb");
  expect(soundOf("v1")?.title).toBe("RnB");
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
