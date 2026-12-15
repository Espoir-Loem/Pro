import { expect, it } from "vitest";
import { platformSymbol } from "../src/shared/utils/platformSymbol";

it("associe chaque symbole SF à son équivalent Material", testMapped);
it("garde un nom déjà décliné par plateforme", testObject);
it("laisse Android vide pour un symbole inconnu", testUnknown);

const mapped = [
  ["chevron.left", "chevron_left"],
  ["arrow.up", "arrow_upward"],
  ["clock", "schedule"],
  ["plus", "add"],
  ["photo", "image"],
  ["chart.bar", "bar_chart"],
  ["arrow.triangle.2.circlepath", "cameraswitch"],
  ["camera.filters", "photo_filter"],
  ["music.note", "music_note"],
  ["mic.fill", "mic"],
  ["pause.fill", "pause"],
  ["trash", "delete"],
  ["paperclip", "attach_file"],
  ["camera", "photo_camera"],
  ["checkmark", "done_all"],
  ["photo.on.rectangle", "photo_library"],
  ["mappin", "location_on"],
  ["heart.fill", "favorite"],
] as const;

function testMapped() {
  for (const [ios, material] of mapped) {
    expect(platformSymbol(ios)).toEqual({ ios, android: material, web: material });
  }
}

function testObject() {
  const name = { ios: "pencil" as const, android: "edit" as const };
  expect(platformSymbol(name)).toBe(name);
}

function testUnknown() {
  expect(platformSymbol("airplane")).toEqual({ ios: "airplane" });
}
