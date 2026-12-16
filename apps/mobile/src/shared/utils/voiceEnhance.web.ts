import type { BiquadSpec, CompressorSpec } from "../types/utils/webAudio";
import { applyGate, encodeWavBlob, measureSamples, normalizeGainDb } from "./voiceProcessing";

const TARGET_RMS_DB = -17;
const CEILING_DBFS = -1.5;
const busSpec: CompressorSpec = {
  thresholdDb: -20,
  ratio: 3.5,
  attackSeconds: 0.008,
  releaseSeconds: 0.24,
  kneeDb: 18,
};
const limiterSpec: CompressorSpec = {
  thresholdDb: -3,
  ratio: 20,
  attackSeconds: 0.0015,
  releaseSeconds: 0.12,
  kneeDb: 0,
};

/** A recorded web voice note, treated offline: room tone gated down, presence lifted, level normalized. */
export async function processVoiceNote(uri: string): Promise<string> {
  try {
    return await treatVoiceNote(uri);
  } catch {
    return uri;
  }
}

async function treatVoiceNote(uri: string): Promise<string> {
  const response = await fetch(uri);
  if (!response.ok) throw new Error("voice note fetch failed");
  const buffer = await decode(response);
  const gated = applyGate(mixdown(buffer), buffer.sampleRate);
  const rendered = await renderVoiceChain(gated, buffer.sampleRate);
  return URL.createObjectURL(encodeWavBlob(normalizeSamples(rendered), buffer.sampleRate));
}

async function decode(response: Response): Promise<AudioBuffer> {
  const context = new AudioContext();
  try {
    return await context.decodeAudioData(await response.arrayBuffer());
  } finally {
    void context.close();
  }
}

function mixdown(buffer: AudioBuffer): Float32Array {
  const mono = new Float32Array(buffer.length);
  for (let i = 0; i < buffer.length; i += 1) mono[i] = channelAverage(buffer, i);
  return mono;
}

function channelAverage(buffer: AudioBuffer, index: number): number {
  let sum = 0;
  for (let channel = 0; channel < buffer.numberOfChannels; channel += 1)
    sum += buffer.getChannelData(channel)[index] ?? 0;
  return sum / buffer.numberOfChannels;
}

async function renderVoiceChain(samples: Float32Array, sampleRate: number): Promise<Float32Array> {
  const context = new OfflineAudioContext(1, samples.length, sampleRate);
  const source = context.createBufferSource();
  source.buffer = copyToBuffer(context, samples, sampleRate);
  source.connect(voiceChain(context));
  source.start();
  const rendered = await context.startRendering();
  return new Float32Array(rendered.getChannelData(0));
}

function copyToBuffer(
  context: BaseAudioContext,
  samples: Float32Array,
  sampleRate: number,
): AudioBuffer {
  const buffer = context.createBuffer(1, samples.length, sampleRate);
  buffer.getChannelData(0).set(samples);
  return buffer;
}

function normalizeSamples(samples: Float32Array): Float32Array {
  const stats = measureSamples(samples);
  const gain = 10 ** (normalizeGainDb(stats.rmsDb, stats.peakDb, TARGET_RMS_DB, CEILING_DBFS) / 20);
  const out = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i += 1)
    out[i] = Math.max(-1, Math.min(1, (samples[i] ?? 0) * gain));
  return out;
}

function voiceChain(context: BaseAudioContext): AudioNode {
  const nodes = voiceFilters(context);
  connectAll(nodes, context.destination);
  return nodes[0] ?? context.destination;
}

function voiceFilters(context: BaseAudioContext): AudioNode[] {
  return [
    filterNode(context, { type: "highpass", frequency: 80, gainDb: 0, qValue: 0.7 }),
    filterNode(context, { type: "peaking", frequency: 180, gainDb: 1.5, qValue: 0.8 }),
    filterNode(context, { type: "peaking", frequency: 3500, gainDb: 4, qValue: 0.9 }),
    filterNode(context, { type: "highshelf", frequency: 8000, gainDb: 2, qValue: 0.7 }),
    compressorNode(context, busSpec),
    compressorNode(context, limiterSpec),
  ];
}

function connectAll(nodes: readonly AudioNode[], destination: AudioNode): void {
  let previous: AudioNode | null = null;
  for (const node of nodes) {
    previous?.connect(node);
    previous = node;
  }
  previous?.connect(destination);
}

function filterNode(context: BaseAudioContext, spec: BiquadSpec): BiquadFilterNode {
  const node = context.createBiquadFilter();
  node.type = spec.type;
  tuneFilter(node, spec);
  return node;
}

function tuneFilter(node: BiquadFilterNode, spec: BiquadSpec) {
  node.frequency.value = spec.frequency;
  node.gain.value = spec.gainDb;
  node.Q.value = spec.qValue;
}

function compressorNode(context: BaseAudioContext, spec: CompressorSpec): DynamicsCompressorNode {
  const node = context.createDynamicsCompressor();
  tuneCompressor(node, spec);
  return node;
}

function tuneCompressor(node: DynamicsCompressorNode, spec: CompressorSpec) {
  node.threshold.value = spec.thresholdDb;
  node.knee.value = spec.kneeDb;
  node.ratio.value = spec.ratio;
  node.attack.value = spec.attackSeconds;
  node.release.value = spec.releaseSeconds;
}
