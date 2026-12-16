import type { SampleStats } from "../types/utils/voiceProcessing";

const WINDOW_SECONDS = 0.02;
const GATE_ATTENUATION_DB = -14;
const GATE_OPEN_DB = 12;
const GATE_CLOSED_DB = 4;
const GATE_SMOOTHING = 0.02;

/** Noise gate gain for one window: full below the floor margin, open well above it. */
export function gateGainDb(windowDb: number, floorDb: number): number {
  const above = windowDb - floorDb;
  if (above >= GATE_OPEN_DB) return 0;
  if (above <= GATE_CLOSED_DB) return GATE_ATTENUATION_DB;
  return (GATE_ATTENUATION_DB * (GATE_OPEN_DB - above)) / (GATE_OPEN_DB - GATE_CLOSED_DB);
}

/** RMS level of every twenty-millisecond window, in decibels below full scale. */
export function windowRmsDb(samples: Float32Array, sampleRate: number): number[] {
  const size = Math.max(1, Math.round(sampleRate * WINDOW_SECONDS));
  const windows: number[] = [];
  for (let start = 0; start < samples.length; start += size)
    windows.push(chunkRmsDb(samples, start, size));
  return windows;
}

/** Room tone estimate: the tenth percentile of the window levels. */
export function noiseFloorDb(windowsDb: readonly number[]): number {
  if (windowsDb.length === 0) return 0;
  const sorted = [...windowsDb].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length * 0.1)] ?? sorted[0] ?? 0;
}

/** The same signal with quiet windows pushed down, smoothed so no click appears. */
export function applyGate(samples: Float32Array, sampleRate: number): Float32Array {
  const windows = windowRmsDb(samples, sampleRate);
  const floorDb = noiseFloorDb(windows);
  const gains = windows.map((windowDb) => 10 ** (gateGainDb(windowDb, floorDb) / 20));
  return gatedSamples(samples, gains, Math.max(1, Math.round(sampleRate * WINDOW_SECONDS)));
}

function gatedSamples(samples: Float32Array, gains: readonly number[], size: number): Float32Array {
  const out = new Float32Array(samples.length);
  let smoothed = 1;
  for (let i = 0; i < samples.length; i += 1) {
    smoothed += ((gains[Math.floor(i / size)] ?? 1) - smoothed) * GATE_SMOOTHING;
    out[i] = (samples[i] ?? 0) * smoothed;
  }
  return out;
}

/** Gain reaching the target RMS without ever crossing the peak ceiling. */
export function normalizeGainDb(
  rmsDbValue: number,
  peakDbValue: number,
  targetRmsDb: number,
  ceilingDb: number,
): number {
  return Math.min(targetRmsDb - rmsDbValue, ceilingDb - peakDbValue);
}

/** RMS and peak levels of a whole buffer. */
export function measureSamples(samples: Float32Array): SampleStats {
  let sum = 0;
  let peak = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const sample = samples[i] ?? 0;
    sum += sample ** 2;
    peak = Math.max(peak, Math.abs(sample));
  }
  return { rmsDb: linToDb(Math.sqrt(sum / Math.max(1, samples.length))), peakDb: linToDb(peak) };
}

/** Sixteen-bit mono WAV blob, the lightest readable format for a voice note. */
export function encodeWavBlob(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  writeHeader(view, sampleRate, samples.length);
  for (let i = 0; i < samples.length; i += 1)
    view.setInt16(44 + i * 2, toInt16(samples[i] ?? 0), true);
  return new Blob([buffer], { type: "audio/wav" });
}

function chunkRmsDb(samples: Float32Array, start: number, size: number): number {
  const end = Math.min(samples.length, start + size);
  let sum = 0;
  for (let i = start; i < end; i += 1) sum += (samples[i] ?? 0) ** 2;
  return linToDb(Math.sqrt(sum / Math.max(1, end - start)));
}

function linToDb(value: number): number {
  return 20 * Math.log10(Math.max(value, 1e-12));
}

function toInt16(sample: number): number {
  return Math.round(Math.max(-1, Math.min(1, sample)) * 32767);
}

function writeHeader(view: DataView, sampleRate: number, count: number) {
  writeFormat(view, sampleRate, count);
  writeDataHeader(view, count);
}

function writeFormat(view: DataView, sampleRate: number, count: number) {
  writeRiffChunk(view, count);
  writeFormatBody(view, sampleRate);
}

function writeRiffChunk(view: DataView, count: number) {
  writeText(view, 0, "RIFF");
  view.setUint32(4, 36 + count * 2, true);
  writeText(view, 8, "WAVEfmt ");
  view.setUint32(16, 16, true);
}

function writeFormatBody(view: DataView, sampleRate: number) {
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
}

function writeDataHeader(view: DataView, count: number) {
  writeText(view, 36, "data");
  view.setUint32(40, count * 2, true);
}

function writeText(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i));
}
