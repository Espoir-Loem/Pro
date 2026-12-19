import { useEffect, useRef, useCallback } from "react";
import type { MutableRefObject } from "react";
import { useAudioPlayer } from "expo-audio";
import type { AudioPlayer } from "expo-audio";
import type { FeedSound, VolumeAtStep } from "../types/utils/feedSound";
import {
  applyNormalizedGain,
  enhanceAudioPlayer,
  precomputeNormalizedGain,
} from "../utils/audioEnhancement";
import { playExclusive, releaseAudio } from "../utils/audioFocus";
import { ensurePlaybackAudioMode } from "../utils/audioSession";
import { useCachedMedia } from "./useCachedMedia";

const CROSSFADE_MS = 200;
const FADE_STEPS = 20;
const audioOptions = { preferredForwardBufferDuration: 4 };
const ramps = new WeakMap<AudioPlayer, ReturnType<typeof setInterval>>();

/** The sound of the video on screen, looped and heard even with the silent switch on.
 *  Switching videos crossfades the old sound out and the new one in. */
export function useFeedSound(sound: FeedSound | null, playing: boolean) {
  const source = useCachedMedia(sound?.source) ?? undefined;
  const player = useAudioPlayer(source, audioOptions);
  const fade = useFade(player);
  usePrepare(player, source);
  useEffect(() => () => stopSoundResources(player), [player]);
  useEffect(() => fade(sound !== null && playing), [fade, sound, playing]);
  return { player };
}

/** Warm the player for a source, ignoring the async gain once the source is gone. */
function usePrepare(player: AudioPlayer, source: number | string | undefined) {
  useEffect(() => {
    const active = { current: true };
    prepare(player, source, () => active.current);
    return () => {
      active.current = false;
    };
  }, [player, source]);
}

function prepare(
  player: AudioPlayer,
  source: number | string | undefined,
  isActive: () => boolean,
) {
  enhanceAudioPlayer(player);
  player.loop = true;
  void ensurePlaybackAudioMode();
  if (source !== undefined) void warmGain(player, String(source), isActive);
}

async function warmGain(player: AudioPlayer, uri: string, isActive: () => boolean) {
  await precomputeNormalizedGain(uri);
  if (isActive()) applyNormalizedGain(player, uri);
}

/** Start or stop one player, crossfading from the previous one when switching. */
function useFade(player: AudioPlayer) {
  const previous = useRef<AudioPlayer | null>(null);
  return useCallback(
    (on: boolean) => (on ? startSound(player, previous) : stopSound(player, previous)),
    [player],
  );
}

function startSound(player: AudioPlayer, previous: MutableRefObject<AudioPlayer | null>) {
  const prev = previous.current;
  if (prev !== null && prev !== player) fadeOut(prev, CROSSFADE_MS);
  fadeIn(player, CROSSFADE_MS);
  playExclusive(player);
  previous.current = player;
}

function stopSound(player: AudioPlayer, previous: MutableRefObject<AudioPlayer | null>) {
  if (player.playing) player.pause();
  if (previous.current === player) previous.current = null;
  releaseAudio(player);
}

/** Stops a leaving sound: no fade keeps writing to a released player. */
function stopSoundResources(player: AudioPlayer) {
  clearRamp(player);
  releaseAudio(player);
}

function fadeIn(player: AudioPlayer, ms: number): void {
  const target = player.volume;
  void player.play();
  rampVolume(player, ms, (step) => (step / FADE_STEPS) * target);
}

function fadeOut(player: AudioPlayer, ms: number): void {
  const from = player.volume;
  rampVolume(
    player,
    ms,
    (step) => from * (1 - step / FADE_STEPS),
    () => settlePause(player, from),
  );
}

/** Pause once faded, then restore the volume so the next play fades from it. */
function settlePause(player: AudioPlayer, restore: number) {
  player.pause();
  player.volume = restore;
}

function rampVolume(player: AudioPlayer, ms: number, valueAt: VolumeAtStep, done?: () => void) {
  clearRamp(player);
  const interval = setInterval(rampTick(player, valueAt, done), ms / FADE_STEPS);
  ramps.set(player, interval);
}

function rampTick(player: AudioPlayer, valueAt: VolumeAtStep, done?: () => void) {
  let step = 0;
  return () => {
    step += 1;
    player.volume = clamp(valueAt(step));
    if (step >= FADE_STEPS) finishRamp(player, done);
  };
}

function finishRamp(player: AudioPlayer, done?: () => void) {
  clearRamp(player);
  done?.();
}

function clearRamp(player: AudioPlayer) {
  const interval = ramps.get(player);
  if (interval !== undefined) clearInterval(interval);
  ramps.delete(player);
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}
