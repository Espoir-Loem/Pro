import { expect, it } from "vitest";
import {
  applyGate,
  encodeWavBlob,
  gateGainDb,
  measureSamples,
  noiseFloorDb,
  normalizeGainDb,
  windowRmsDb,
} from "../src/shared/utils/voiceProcessing";

it("garde les fenêtres fortes et atténue le bruit de fond", testGateCurve);
it("isole la voix en atténuant les silences entre les mots", testGateIsolatesQuietParts);
it("mesure le niveau RMS de chaque fenêtre de vingt millisecondes", testWindowRms);
it("prend le bruit de fond au dixième percentile des fenêtres", testNoiseFloor);
it("limite le gain par le niveau RMS visé et par le plafond de crête", testNormalizeGain);
it("mesure le niveau RMS et le pic d'un signal", testMeasureSamples);
it("encode un WAV mono seize bits lisible", testEncodeWav);

function testGateCurve() {
  expect(gateGainDb(-8, -50)).toBe(0);
  expect(gateGainDb(-50, -50)).toBe(-14);
  expect(gateGainDb(-42, -50)).toBeCloseTo(-7, 5);
}

function testGateIsolatesQuietParts() {
  const samples = new Float32Array(1000).fill(0.002);
  samples.fill(0.5, 0, 500);
  const gated = applyGate(samples, 1000);
  expect(segmentRmsDb(gated, 0, 400)).toBeGreaterThan(-8);
  expect(segmentRmsDb(gated, 600, 1000)).toBeLessThan(-60);
}

function testWindowRms() {
  const samples = new Float32Array(100).fill(0.5);
  const windows = windowRmsDb(samples, 1000);
  expect(windows).toHaveLength(5);
  expect(windows[0]).toBeCloseTo(-6.02, 1);
}

function testNoiseFloor() {
  const windows = [-10, -20, -30, -40, -50, -60, -15, -25, -35, -45, -55];
  expect(noiseFloorDb(windows)).toBe(-55);
}

function testNormalizeGain() {
  expect(normalizeGainDb(-30, -12, -17, -1.5)).toBeCloseTo(10.5, 5);
  expect(normalizeGainDb(-30, -20, -17, -1.5)).toBeCloseTo(13, 5);
  expect(normalizeGainDb(-10, -2, -17, -1.5)).toBeCloseTo(-7, 5);
}

function testMeasureSamples() {
  const stats = measureSamples(new Float32Array([0.5, -0.5, 0.5, -0.5]));
  expect(stats.peakDb).toBeCloseTo(-6.02, 1);
  expect(stats.rmsDb).toBeCloseTo(-6.02, 1);
}

async function testEncodeWav() {
  const blob = encodeWavBlob(new Float32Array([0, 0.5, -0.5, 1]), 8000);
  expect(blob.type).toBe("audio/wav");
  expect(blob.size).toBe(52);
  const bytes = new Uint8Array(await blob.arrayBuffer());
  expect(String.fromCharCode(...bytes.slice(0, 4))).toBe("RIFF");
  expect(new DataView(bytes.buffer).getUint32(24, true)).toBe(8000);
}

function segmentRmsDb(samples: Float32Array, from: number, to: number): number {
  let sum = 0;
  for (let i = from; i < to; i += 1) sum += (samples[i] ?? 0) ** 2;
  return 20 * Math.log10(Math.sqrt(sum / (to - from)) + 1e-12);
}
