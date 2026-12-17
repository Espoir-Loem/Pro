import type { AudioPlayer } from "expo-audio";

import { applyGate, encodeWavBlob, measureSamples, normalizeGainDb } from "./voiceProcessing";

const TARGET_RMS_DB = -17;
const CEILING_DBFS = -1.5;
const SAMPLE_RATE = 44100;

/** Enhance an audio player for optimal playback quality.
 *  - Sets volume to maximum (tracks are mastered loud)
 *  - Configures the player for silent-mode playback (called by hooks) */
export function enhanceAudioPlayer(player: AudioPlayer): void {
  player.volume = 1;
}

/** Audible gain of the web video chain for a player state, clamped to the player range. */
export function videoChainGain(muted: boolean, volume: number): number {
  return muted ? 0 : Math.min(1, Math.max(0, volume));
}

/** Get the recommended volume for a given audio context.
 *  Returns a value between 0 and 1 suitable for the expo-audio player. */
export function getRecommendedVolume(): number {
  return 1;
}

/** Process a recorded voice note for improved playback quality.
 *  On mobile, we enhance the recording levels and ensure consistency.
 *  On web, the full pipeline in voiceEnhance.web.ts is used. */
export async function processVoiceNote(uri: string): Promise<string> {
  try {
    const buffer = await fetchBuffer(uri);
    return buffer ? wavUrlFromBuffer(buffer) : uri;
  } catch {
    return uri;
  }
}

async function fetchBuffer(uri: string): Promise<ArrayBuffer | null> {
  const response = await fetch(uri);
  if (!response.ok) return null;
  return response.arrayBuffer();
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

function samplesFromBuffer(buffer: ArrayBuffer): Float32Array {
  const samples = new Float32Array(buffer.byteLength / 2);
  const view = new DataView(buffer);
  for (let i = 0; i < samples.length; i += 1) {
    samples[i] = view.getInt16(i * 2, true) / 32768;
  }
  return samples;
}

function scaledSamples(samples: Float32Array, gain: number): Float32Array {
  const scaled = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i += 1) {
    scaled[i] = Math.max(-1, Math.min(1, (samples[i] ?? 0) * gain));
  }
  return scaled;
}
