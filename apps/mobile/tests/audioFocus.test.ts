import type { AudioPlayer } from "expo-audio";
import { expect, it } from "vitest";
import { playExclusive, releaseAudio } from "../src/shared/utils/audioFocus";

it("joue un seul son à la fois dans l'app", testSingleSound);
it("libère un lecteur et laisse le suivant jouer", testRelease);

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
  expect(first.paused).toBe(false);
  expect(second.paused).toBe(false);
}

function fakePlayer(): AudioPlayer {
  const player = { paused: true };
  const toggle = (paused: boolean) => () => (player.paused = paused);
  return Object.assign(player, { play: toggle(false), pause: toggle(true) }) as unknown as AudioPlayer;
}
