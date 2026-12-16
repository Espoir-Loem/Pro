import type { VideoPlayer } from "expo-video";
import type {
  MountedVideosTarget,
  VideoEventTarget,
  VideoInsertTarget,
} from "../types/utils/audioEnhancement";
import type { BiquadSpec, CompressorSpec } from "../types/utils/webAudio";
import { videoChainGain } from "./audioEnhancement";

const ATTACH_ATTEMPTS = 25;
const ATTACH_DELAY_MS = 120;
const MAKEUP_GAIN = 1.6;
const glueSpec: CompressorSpec = {
  thresholdDb: -18,
  ratio: 2.5,
  attackSeconds: 0.01,
  releaseSeconds: 0.22,
  kneeDb: 18,
};
const limiterSpec: CompressorSpec = {
  thresholdDb: -2.5,
  ratio: 20,
  attackSeconds: 0.0015,
  releaseSeconds: 0.1,
  kneeDb: 0,
};
let sharedContext: AudioContext | null = null;
const attachedElements = new WeakSet<HTMLVideoElement>();

/** Full volume, then the mounted web video is routed through a presence chain once it appears. */
export function enhanceVideoPlayer(player: VideoPlayer): void {
  player.volume = 1;
  scheduleAttach(player, ATTACH_ATTEMPTS);
}

function scheduleAttach(player: VideoPlayer, attemptsLeft: number): void {
  if (tryAttach(player) || attemptsLeft <= 0) return;
  setTimeout(() => scheduleAttach(player, attemptsLeft - 1), ATTACH_DELAY_MS);
}

function tryAttach(player: VideoPlayer): boolean {
  const element = mountedElement(player);
  if (element === undefined) return false;
  if (attachedElements.has(element)) return true;
  attachedElements.add(element);
  attachChain(player, element);
  return true;
}

function mountedElement(player: VideoPlayer): HTMLVideoElement | undefined {
  const target = player as unknown as MountedVideosTarget;
  return target._mountedVideos?.values().next().value;
}

function attachChain(player: VideoPlayer, element: HTMLVideoElement): void {
  const context = sharedAudioContext();
  const source = routeSource(context, element);
  if (source !== null) insertSafely({ player, context, source });
  resumeLater(context);
}

function resumeLater(context: AudioContext): void {
  for (const delay of [800, 2500]) {
    setTimeout(() => {
      if (context.state === "suspended") void context.resume().catch(() => undefined);
    }, delay);
  }
}

function routeSource(
  context: AudioContext,
  element: HTMLVideoElement,
): MediaElementAudioSourceNode | null {
  try {
    return connectDirect(context.createMediaElementSource(element), context);
  } catch {
    return null;
  }
}

function connectDirect(
  source: MediaElementAudioSourceNode,
  context: AudioContext,
): MediaElementAudioSourceNode {
  source.connect(context.destination);
  return source;
}

function insertSafely(target: VideoInsertTarget): void {
  try {
    insertChain(target.player, target.context, target.source);
  } catch {
    reconnectDirect(target.source, target.context);
  }
}

function reconnectDirect(source: MediaElementAudioSourceNode, context: AudioContext): void {
  try {
    source.disconnect();
    connectDirect(source, context);
  } catch {
    return;
  }
}

function insertChain(
  player: VideoPlayer,
  context: AudioContext,
  source: MediaElementAudioSourceNode,
): void {
  const nodes = buildVideoChain(context, player);
  source.disconnect();
  connectAll(source, nodes, context);
}

function connectAll(source: AudioNode, nodes: readonly AudioNode[], context: AudioContext): void {
  let previous: AudioNode = source;
  for (const node of nodes) {
    previous.connect(node);
    previous = node;
  }
  previous.connect(context.destination);
}

function buildVideoChain(context: AudioContext, player: VideoPlayer): AudioNode[] {
  const output = gainNode(context, videoChainGain(player.muted, player.volume));
  syncPlayerGain(player, context, output);
  return [...videoFilters(context), output];
}

function videoFilters(context: AudioContext): AudioNode[] {
  return [
    gainNode(context, MAKEUP_GAIN),
    filterNode(context, { type: "highpass", frequency: 70, gainDb: 0, qValue: 0.7 }),
    filterNode(context, { type: "peaking", frequency: 3200, gainDb: 3, qValue: 0.9 }),
    filterNode(context, { type: "highshelf", frequency: 8000, gainDb: 1.5, qValue: 0.7 }),
    compressorNode(context, glueSpec),
    compressorNode(context, limiterSpec),
  ];
}

function syncPlayerGain(player: VideoPlayer, context: AudioContext, output: GainNode): void {
  const target = player as unknown as VideoEventTarget;
  target.addListener?.("mutedChange", () => applyGain(player, context, output));
  target.addListener?.("volumeChange", () => applyGain(player, context, output));
}

function applyGain(player: VideoPlayer, context: AudioContext, output: GainNode): void {
  void output.gain.setTargetAtTime(
    videoChainGain(player.muted, player.volume),
    context.currentTime,
    0.02,
  );
}

function sharedAudioContext(): AudioContext {
  sharedContext ??= new AudioContext();
  if (sharedContext.state === "suspended") void sharedContext.resume().catch(() => undefined);
  return sharedContext;
}

function gainNode(context: AudioContext, value: number): GainNode {
  const node = context.createGain();
  node.gain.value = value;
  return node;
}

function filterNode(context: AudioContext, spec: BiquadSpec): BiquadFilterNode {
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

function compressorNode(context: AudioContext, spec: CompressorSpec): DynamicsCompressorNode {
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
