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
import type { VoiceRecorder } from "../types/hooks/useVoice";

/** Voice note recorder in high quality (AAC 44.1 kHz, 128 kbit/s), as in WhatsApp. */
export function useVoiceRecorder(): VoiceRecorder {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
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
  return keepVoice(recorder.uri, elapsedMs);
}

async function stopRecording(recorder: AudioRecorder) {
  await recorder.stop();
  await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
}
