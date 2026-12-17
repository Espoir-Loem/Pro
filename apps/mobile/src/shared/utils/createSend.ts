import { videoInputOf } from "./addFlow";
import { postInputs } from "./addPostFlows";
import { isFiltered } from "./filters";
import { trimActive } from "./videoEdit";
import type { PostInput, VideoInput } from "../types";
import type { AddDraft } from "../types/utils/addFlow";
import type { ComposerAttachment, CreateState } from "../types/utils/createFlow";
import type { CreateSource } from "../types/hooks/useCreateFlow";

/** Publishes what the page holds: the captured media, or the composer text and its element. */
export function sendCreation(state: CreateState, source: CreateSource): boolean {
  if (state.screen === "compose") return sendComposer(state, source);
  if (state.mode === "video") return source.onPublishVideo(filmedVideo(state));
  return source.onPublishPost({ body: state.draft.caption, attachment: photosOf(state.draft) });
}

/** Video payload carrying the filter and the sound chosen before publishing. */
export function filmedVideo({ draft, filter, sound }: CreateState): VideoInput {
  const input = videoInputOf(draft);
  const edited = trimActive(draft.videoTrim) ? { ...input, trim: draft.videoTrim } : input;
  const filtered = isFiltered(filter) ? { ...edited, filter } : edited;
  return sound === null ? filtered : { ...filtered, sound };
}

function photosOf(draft: AddDraft) {
  return { kind: "photo" as const, photos: draft.photos };
}

function sendComposer({ attachment, draft }: CreateState, source: CreateSource): boolean {
  const body = draft.body.trim();
  if (attachment === null) return source.onPublishPost({ body });
  if (attachment === "event") return source.onPublishEvent(draft.event) && sideText(body, source);
  if (attachment === "offer") return source.onPublishOffer(draft.offer) && sideText(body, source);
  const input = composerPost(attachment, draft);
  return input !== null && source.onPublishPost(input);
}

function sideText(body: string, source: CreateSource): boolean {
  return body === "" || source.onPublishPost({ body });
}

/** Post of the composer: its text above the photos, the poll or the document. */
export function composerPost(
  kind: Exclude<ComposerAttachment, "event" | "offer">,
  draft: AddDraft,
): PostInput | null {
  const input = postInputs[kind]({ ...draft, caption: draft.body });
  if (input === null || kind !== "poll" || draft.body.trim() === "") return input;
  return { ...input, body: `${draft.body.trim()}\n\n${input.body}` };
}
