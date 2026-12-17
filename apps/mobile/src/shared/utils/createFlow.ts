import { addSteps, emptyAddDraft, stepReady } from "./addFlow";
import { customFilterSpec } from "./customFilters";
import { filterSpec } from "./filters";
import { fullTrim } from "./videoEdit";
import { documentOf, photoLimit } from "./mediaPost";
import { textPostLimit, checkTextPost } from "./textPost";
import { checkVideoCaption } from "./videoPost";
import type { CapturedUri } from "../types";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { FeedSoundId } from "../types/utils/feedSound";
import type { FilterEntry, FilterId, FilterSpec } from "../types/utils/filters";
import type { CustomFilter } from "../types/utils/customFilters";
import type { AddDraft, AddStep } from "../types/utils/addFlow";
import type {
  AttachmentEditor,
  CaptureMode,
  ComposerAttachment,
  CreateMode,
  CreateScreenKey,
  CreateState,
  EditorStep,
  FilterMedia,
} from "../types/utils/createFlow";

const initialMedia: FilterMedia = {
  filter: "none",
  customFilters: [],
  customFilterId: null,
  sound: null,
  attachment: null,
};

/** Create page as it opens: the video camera, no filter, no sound, nothing captured. */
export function initialCreate(): CreateState {
  const view = { screen: "camera", returnTo: "camera", mode: "video" } as const;
  return { ...view, ...initialMedia, draft: emptyAddDraft(), notice: "" };
}

/** Picks the sound laid over the next filmed video, or clears it. */
export function withSound(state: CreateState, sound: FeedSoundId | null): CreateState {
  return { ...state, sound };
}

function withDraft(state: CreateState, patch: Partial<AddDraft>): CreateState {
  return { ...state, draft: { ...state.draft, ...patch }, notice: "" };
}

/** Switches mode: text opens the composer, video and photo the camera. */
export function withMode(state: CreateState, mode: CaptureMode): CreateState {
  return { ...state, mode, screen: mode === "text" ? "compose" : "camera", notice: "" };
}

/** Picks a capture mode, or opens Pro studio for the other creations. */
export function withCreateMode(state: CreateState, mode: CreateMode): CreateState {
  return mode === "studio" ? withScreen(state, "studio") : withMode(state, mode);
}

/** Opens the full-screen editor of an element joined to the text. */
export function withEditor(state: CreateState, editor: AttachmentEditor): CreateState {
  return withScreen({ ...state, mode: "text" }, editor);
}

/** Opens an editor and remembers the screen it was opened from. */
export function openedEditor(state: CreateState, editor: AttachmentEditor): CreateState {
  return { ...withEditor(state, editor), returnTo: state.screen };
}

/** Back from an editor to the screen that opened it. */
export function leftEditor(state: CreateState): CreateState {
  return withScreen(state, state.returnTo);
}

/** Opens the sound page and remembers the screen it was opened from. */
export function openedSounds(state: CreateState): CreateState {
  return { ...withScreen(state, "sounds"), returnTo: state.screen };
}

/** Back from the sound page to the screen that opened it. */
export function leftSounds(state: CreateState): CreateState {
  return withScreen(state, state.returnTo);
}

/** Keeps the chosen sound and returns to the screen that opened the sound page. */
export function pickedSound(state: CreateState, sound: FeedSoundId | null): CreateState {
  return withScreen(withSound(state, sound), state.returnTo);
}

/** Picks a built-in filter, clearing any personal preset. */
export function pickedFilter(state: CreateState, filter: FilterId): CreateState {
  return { ...state, filter, customFilterId: null };
}

/** Picks a personal preset by its id, or clears it with null. */
export function pickedCustomFilter(state: CreateState, id: string | null): CreateState {
  return { ...state, customFilterId: id };
}

/** Saves a personal preset, replacing the one with the same id, and selects it. */
export function savedCustomFilter(state: CreateState, preset: CustomFilter): CreateState {
  const exists = state.customFilters.some((custom) => custom.id === preset.id);
  const customFilters = exists
    ? state.customFilters.map((custom) => (custom.id === preset.id ? preset : custom))
    : [...state.customFilters, preset];
  return { ...state, customFilters, customFilterId: preset.id };
}

/** Deletes a personal preset, clearing the selection when it was the active one. */
export function deletedCustomFilter(state: CreateState, id: string): CreateState {
  const customFilters = state.customFilters.filter((custom) => custom.id !== id);
  const customFilterId = state.customFilterId === id ? null : state.customFilterId;
  return { ...state, customFilters, customFilterId };
}

/** Presets read from the phone at start: the selection survives only if it still exists. */
export function loadedCustomFilters(state: CreateState, customs: CustomFilter[]): CreateState {
  const active = customs.some((custom) => custom.id === state.customFilterId);
  return { ...state, customFilters: customs, customFilterId: active ? state.customFilterId : null };
}

/** Rendering form of the active filter: the personal preset when one is selected, else the built-in. */
export function activeFilterSpec(state: CreateState): FilterSpec {
  const custom = state.customFilters.find((preset) => preset.id === state.customFilterId);
  return custom ? customFilterSpec(custom) : filterSpec(state.filter);
}

/** Whether a rail entry is the selected filter of the page. */
export function entryIsActive(entry: FilterEntry, state: CreateState): boolean {
  if (entry.custom) return state.customFilterId === entry.custom.id;
  return state.customFilterId === null && state.filter === entry.builtin;
}

/** Selects a rail entry on the page flow. */
export function pickFilterEntry(flow: CreateFlow, entry: FilterEntry): void {
  if (entry.custom) flow.pickCustomFilter(entry.custom.id);
  else if (entry.builtin) flow.chooseFilter(entry.builtin);
}

/** Long press of a rail entry: edits a personal preset, nothing on a built-in one. */
export function editPresetHandler(
  entry: FilterEntry,
  onEdit: (preset: CustomFilter) => void,
): (() => void) | undefined {
  const custom = entry.custom;
  return custom ? () => onEdit(custom) : undefined;
}

/** Moves to another screen of the page. */
export function withScreen(state: CreateState, screen: CreateScreenKey): CreateState {
  return { ...state, screen, notice: "" };
}

/** Keeps the filmed or picked video and shows it full screen. */
export function withVideo(state: CreateState, videoUri: CapturedUri): CreateState {
  return withScreen(withDraft(state, { videoUri, videoTrim: fullTrim, photos: [] }), "review");
}

/** Adds a photo taken with the camera, four at most, staying on the camera. */
export function withPhotoTaken(state: CreateState, uri: CapturedUri): CreateState {
  if (state.draft.photos.length >= photoLimit) return state;
  return withDraft(state, { photos: [...state.draft.photos, uri] });
}

/** Photos picked in the gallery: shown full screen, or joined to the text in the composer. */
export function withPhotosPicked(state: CreateState, uris: CapturedUri[]): CreateState {
  const next = withDraft(state, { photos: uris.slice(0, photoLimit) });
  if (state.mode === "text") return { ...next, attachment: "photo" };
  return withScreen(next, "review");
}

/** Drops what was captured and goes back to the camera. */
export function retaken(state: CreateState): CreateState {
  return withScreen(withDraft(state, { videoUri: "", videoTrim: fullTrim, photos: [] }), "camera");
}

/** Joins the edited element to the text and returns to the composer. */
export function attached(state: CreateState, kind: ComposerAttachment): CreateState {
  return { ...state, attachment: kind, screen: "compose", notice: "" };
}

/** Removes the joined element from the text. */
export function detached(state: CreateState): CreateState {
  const photos = state.attachment === "photo" ? [] : state.draft.photos;
  return { ...withDraft(state, { photos }), attachment: null };
}

/** Whether every field of a full-screen editor is valid, captions aside. */
export function editorReady(editor: AttachmentEditor, draft: AddDraft): boolean {
  return addSteps[editor].every(
    (step, index) => step.key === "caption" || stepReady(editor, index, draft),
  );
}

/** Full-screen editor of a joined element, or null for photos and PDFs. */
export function attachmentEditor(kind: ComposerAttachment): AttachmentEditor | null {
  if (kind === "photo" || kind === "document") return null;
  return kind;
}

function attachmentReady(kind: ComposerAttachment, draft: AddDraft): boolean {
  if (kind === "photo") return draft.photos.length > 0;
  if (kind === "document") return documentOf(draft.documentId, draft.documents) !== null;
  return editorReady(kind, draft);
}

/** Composer may publish a valid text alone, or a valid element with an optional text. */
export function composeReady({ attachment, draft }: CreateState): boolean {
  if (attachment === null) return checkTextPost(draft.body).ok;
  return attachmentReady(attachment, draft) && draft.body.trim().length <= textPostLimit;
}

/** Filmed video or photos may go out once the caption is valid. */
export function postReady({ draft }: CreateState): boolean {
  const captured = draft.videoUri !== "" || draft.photos.length > 0;
  return captured && checkVideoCaption(draft.caption).ok;
}

const editorScreens: readonly CreateScreenKey[] = ["poll", "event", "offer"];

/** Whether the screen is the full-screen editor of an element joined to the text. */
export function isEditorScreen(screen: CreateScreenKey): screen is AttachmentEditor {
  return editorScreens.includes(screen);
}

function isEditorStep(step: AddStep): step is EditorStep {
  return !["visual", "caption", "body", "photos", "document"].includes(step.key);
}

/** Fields of a full-screen editor, all on one page, captions left to the composer. */
export function editorSteps(editor: AttachmentEditor): EditorStep[] {
  return addSteps[editor].filter(isEditorStep);
}
