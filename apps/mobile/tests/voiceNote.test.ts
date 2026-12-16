import { expect, it } from "vitest";
import {
  formatVoiceDuration,
  keepVoice,
  voiceLimitReached,
  voicePlayerAction,
  voiceProgress,
  voiceView,
  waveformBars,
} from "../src/shared/utils/voiceNote";

it("dessine la forme d'onde avec la part déjà écoutée", () => {
  const bars = waveformBars(0.5, 4);
  expect(bars.map((bar) => bar.played)).toEqual([true, true, false, false]);
  expect(bars[1]?.height).toBe(13);
});

it("affiche minutes et secondes", () => {
  expect(formatVoiceDuration(7)).toBe("0:07");
  expect(formatVoiceDuration(83.4)).toBe("1:23");
  expect(formatVoiceDuration(-3)).toBe("0:00");
});

it("garde une note d'au moins une seconde", () => {
  expect(keepVoice("file:///n.m4a", 4600)).toEqual({ uri: "file:///n.m4a", seconds: 5 });
  expect(keepVoice("file:///n.m4a", 400)).toBeNull();
  expect(keepVoice(null, 4000)).toBeNull();
});

it("borne la progression de l'écoute", () => {
  expect(voiceProgress(5, 10)).toBe(0.5);
  expect(voiceProgress(12, 10)).toBe(1);
  expect(voiceProgress(3, 0)).toBe(0);
});

it("reprend une note finie depuis le début", () => {
  expect(voicePlayerAction(true, 2, 10)).toBe("pause");
  expect(voicePlayerAction(false, 10, 10)).toBe("restart");
  expect(voicePlayerAction(false, 2, 10)).toBe("play");
});

it("arrête l'enregistrement à deux minutes", () => {
  expect(voiceLimitReached(119999)).toBe(false);
  expect(voiceLimitReached(120000)).toBe(true);
});

it("montre la durée totale à l'arrêt et le temps écouté en lecture", () => {
  const idle = voiceView({ playing: false, currentTime: 0, duration: 0 }, 9);
  expect(idle).toEqual({ playing: false, progress: 0, label: "0:09", action: "play" });
  const playing = voiceView({ playing: true, currentTime: 3, duration: 12 }, 9);
  expect(playing).toMatchObject({ progress: 0.25, label: "0:03", action: "pause" });
});
