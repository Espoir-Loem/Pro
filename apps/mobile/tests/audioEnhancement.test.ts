import type { AudioPlayer } from "expo-audio";
import type { VideoPlayer } from "expo-video";
import { expect, it } from "vitest";
import { enhanceAudioPlayer, videoChainGain } from "../src/shared/utils/audioEnhancement";
import { enhanceVideoPlayer } from "../src/shared/utils/enhanceVideoPlayer";

it("met le lecteur audio au volume maximum", testAudioFullVolume);
it("met le lecteur vidéo au volume maximum sans toucher au muet", testVideoFullVolume);
it("coupe le gain de la chaîne vidéo quand le lecteur est muet", testVideoChainGainMuted);
it("suit le volume du lecteur dans la chaîne vidéo", testVideoChainGainVolume);

function testAudioFullVolume() {
  const player = fakeAudioPlayer();
  enhanceAudioPlayer(player);
  expect(player.volume).toBe(1);
}

function testVideoFullVolume() {
  const player = fakeVideoPlayer();
  enhanceVideoPlayer(player);
  expect(player.volume).toBe(1);
  expect(player.muted).toBe(true);
}

function testVideoChainGainMuted() {
  expect(videoChainGain(true, 1)).toBe(0);
}

function testVideoChainGainVolume() {
  expect(videoChainGain(false, 0.6)).toBeCloseTo(0.6, 5);
  expect(videoChainGain(false, 1.4)).toBe(1);
  expect(videoChainGain(false, -0.2)).toBe(0);
}

function fakeAudioPlayer(): AudioPlayer {
  return { volume: 0.4 } as AudioPlayer;
}

function fakeVideoPlayer(): VideoPlayer {
  return { volume: 0.4, muted: true } as unknown as VideoPlayer;
}
