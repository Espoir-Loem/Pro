import { useState } from "react";
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import type { AudioRecorder } from "expo-audio";
import { keepVoice } from "../utils/voiceNote";
import { processVoiceNote } from "../utils/voiceEnhance";
import type { VoiceRecorder } from "../types/hooks/useVoice";

const voicePreset = { ...RecordingPresets.HIGH_QUALITY, numberOfChannels: 1 };

/** Mono voice recorder, as in WhatsApp; the finished note is treated before it is kept. */
export function useVoiceRecorder(): VoiceRecorder {
  const recorder = useAudioRecorder(voicePreset);
  const state = useAudioRecorderState(recorder, 200);
  const [notice, setNotice] = useState("");
  const { isRecording: recording, durationMillis: elapsedMs } = state;
  return { recording, elapsedMs, notice, ...controls(recorder, elapsedMs, setNotice) };
}

function controls(recorder: AudioRecorder, elapsedMs: number, setNotice: (value: string) => void) {
  return {
    start: () => void startRecording(recorder, setNotice),
    finish: () => finishRecording(recorder, elapsedMs),
    cancel: () => void stopRecording(recorder),
  };
}

async function startRecording(recorder: AudioRecorder, setNotice: (value: string) => void) {
  const permission = await requestRecordingPermissionsAsync();
  if (!permission.granted) return setNotice("Autorisez le micro pour envoyer une note vocale.");
  setNotice("");
  await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
  await recorder.prepareToRecordAsync();
  recorder.record();
}

async function finishRecording(recorder: AudioRecorder, elapsedMs: number) {
  await stopRecording(recorder);
  const uri = recorder.uri === null ? null : await processVoiceNote(recorder.uri);
  return keepVoice(uri, elapsedMs);
}

async function stopRecording(recorder: AudioRecorder) {
  await recorder.stop();
  await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
}
