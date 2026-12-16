/** Native voice notes keep the recorded file: the managed runtime exposes no audio decoding to treat it with. */
export async function processVoiceNote(uri: string): Promise<string> {
  return uri;
}
