import type { AudioPlayer } from "expo-audio";
import type { VideoPlayer } from "expo-video";
import { expect, it } from "vitest";
import { enhanceAudioPlayer, enhanceVideoPlayer } from "../src/shared/utils/audioEnhancement";

it("met le lecteur audio au volume maximum", testAudioFullVolume);
it("met le lecteur vidéo au volume maximum sans toucher au muet", testVideoFullVolume);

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

function fakeAudioPlayer(): AudioPlayer {
  return { volume: 0.4 } as AudioPlayer;
}

function fakeVideoPlayer(): VideoPlayer {
  return { volume: 0.4, muted: true } as unknown as VideoPlayer;
}
