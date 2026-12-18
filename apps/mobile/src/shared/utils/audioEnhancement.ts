import type { AudioPlayer } from "expo-audio";

import { applyGate, encodeWavBlob, measureSamples, normalizeGainDb } from "./voiceProcessing";

const TARGET_RMS_DB = -17;
const CEILING_DBFS = -1.5;
const SAMPLE_RATE = 44100;

/** Cache of normalized gain per audio URI, so every track plays at a consistent
 *  perceived loudness without reading the file on every play. */
const normalizedGainCache: Map<string, number> = new Map();

/** Full volume for an audio player: tracks are mastered loud, playback never attenuates them. */
export function enhanceAudioPlayer(player: AudioPlayer): void {
  player.volume = 1;
}

/** Audible gain of the web video chain for a player state, clamped to the player range. */
export function videoChainGain(muted: boolean, volume: number): number {
  return muted ? 0 : Math.min(1, Math.max(0, volume));
}

/** Get the recommended volume for a given audio context. */
export function getRecommendedVolume(): number {
  return 1;
}

/** Apply the pre-computed normalized gain to a player, falling back to full volume. */
export function applyNormalizedGain(player: AudioPlayer, uri: string): void {
  const gain = normalizedGainCache.get(uri);
  if (gain !== undefined) {
    player.volume = Math.min(1, Math.max(0, gain));
  } else {
    player.volume = 1;
  }
}

/** Pre-compute and cache the normalized gain for a URI so playback starts at a
 *  consistent perceived loudness. Safe to call multiple times for the same URI. */
export async function precomputeNormalizedGain(uri: string): Promise<void> {
  if (normalizedGainCache.has(uri)) return;
  try {
    const buffer = await fetchBuffer(uri);
    if (!buffer) return;
    const samples = samplesFromBuffer(buffer);
    const gated = applyGate(samples, SAMPLE_RATE);
    const stats = measureSamples(gated);
    const gainDb = normalizeGainDb(stats.rmsDb, stats.peakDb, TARGET_RMS_DB, CEILING_DBFS);
    const gain = Math.pow(10, gainDb / 20);
    normalizedGainCache.set(uri, gain);
  } catch {
    // Leave uncached; player will use full volume.
  }
}

async function fetchBuffer(uri: string): Promise<ArrayBuffer | null> {
  const response = await fetch(uri);
  if (!response.ok) return null;
  return response.arrayBuffer();
}

function samplesFromBuffer(buffer: ArrayBuffer): Float32Array {
  const samples = new Float32Array(buffer.byteLength / 2);
  const view = new DataView(buffer);
  for (let i = 0; i < samples.length; i += 1) {
    samples[i] = view.getInt16(i * 2, true) / 32768;
  }
  return samples;
}

/** Async audio processing for improved quality.
 *  Process audio file before playback for best quality.
 *  Returns a new URI with processed audio, or the original URI if processing fails. */
export async function processAudioAsync(uri: string): Promise<string> {
  try {
    const buffer = await fetchBuffer(uri);
    return buffer ? wavUrlFromBuffer(buffer) : uri;
  } catch {
    return uri;
  }
}

function wavUrlFromBuffer(buffer: ArrayBuffer): string {
  const gated = applyGate(samplesFromBuffer(buffer), SAMPLE_RATE);
  return enhancedWavUrl(gated);
}

function enhancedWavUrl(gated: Float32Array): string {
  const stats = measureSamples(gated);
  const gain = normalizeGainDb(stats.rmsDb, stats.peakDb, TARGET_RMS_DB, CEILING_DBFS);
  const blob = encodeWavBlob(scaledSamples(gated, gain), SAMPLE_RATE);
  return URL.createObjectURL(blob);
}

function scaledSamples(samples: Float32Array, gain: number): Float32Array {
  const scaled = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i += 1) {
    scaled[i] = Math.max(-1, Math.min(1, (samples[i] ?? 0) * gain));
  }
  return scaled;
}
