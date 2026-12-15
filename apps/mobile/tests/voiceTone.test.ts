import { expect, it } from "vitest";
import { colors } from "../src/shared/utils/theme";
import { voiceColors } from "../src/shared/utils/voiceTone";

it("contraste la note vocale avec sa bulle", () => {
  expect(voiceColors("light").fore).toBe(colors.surface);
  expect(voiceColors("dark")).toEqual({ fore: colors.ink, track: colors.line });
});
