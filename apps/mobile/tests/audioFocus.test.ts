import type { AudioPlayer } from "expo-audio";
import type { VideoPlayer } from "expo-video";
import { expect, it } from "vitest";
import { playExclusive, releaseAudio } from "../src/shared/utils/audioFocus";

it("joue un seul son à la fois dans l'app", testSingleSound);
it("libère un lecteur et laisse le suivant jouer", testRelease);
it("un son et la vidéo d'une autre carte ne jouent jamais ensemble", testMixedPlayers);

function testSingleSound() {
  const first = fakePlayer();
  const second = fakePlayer();
  playExclusive(first);
  playExclusive(second);
  expect(first.paused).toBe(true);
  expect(second.paused).toBe(false);
}

function testRelease() {
  const first = fakePlayer();
  const second = fakePlayer();
  playExclusive(first);
  releaseAudio(first);
  playExclusive(second);
  expect(first.paused).toBe(true);
  expect(second.paused).toBe(false);
}

function testMixedPlayers() {
  const sound = fakePlayer();
  const video = fakePlayer();
  playExclusive(sound);
  playExclusive(video as unknown as VideoPlayer);
  expect(sound.paused).toBe(true);
  expect(video.paused).toBe(false);
}

function fakePlayer(): AudioPlayer {
  const player = { paused: true };
  const toggle = (paused: boolean) => () => (player.paused = paused);
  return Object.assign(player, {
    play: toggle(false),
    pause: toggle(true),
  }) as unknown as AudioPlayer;
}
