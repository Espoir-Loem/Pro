import { useState } from "react";
import { bakePhotos } from "../utils/bakePhoto";
import { composerTools, createModes, studioChoices } from "../utils/createChoices";
import {
  attached,
  detached,
  initialCreate,
  leftEditor,
  leftSounds,
  openedEditor,
  openedSounds,
  pickedSound,
  retaken,
  withCreateMode,
  withPhotoTaken,
  withPhotosPicked,
  withScreen,
  withVideo,
} from "../utils/createFlow";
import { sendCreation } from "../utils/createSend";
import type { CapturedUri, PhotoRef } from "../types";
import type { AddDraft } from "../types/utils/addFlow";
import type {
  AttachmentEditor,
  ComposerAttachment,
  CreateMode,
  CreateScreenKey,
  CreateState,
} from "../types/utils/createFlow";
import type { FeedSoundId } from "../types/utils/feedSound";
import type { FilterId } from "../types/utils/filters";
import type {
  CreateContext,
  CreateFlow,
  CreateNestedKey,
  CreateSource,
  SetCreate,
} from "../types/hooks/useCreateFlow";

/** Create page: camera, full-screen review, publishing screen and text composer. */
export function useCreateFlow(source: CreateSource): CreateFlow {
  const [state, setState] = useState<CreateState>(initialCreate);
  const [busy, setBusy] = useState(false);
  const flow = { ...state, busy, ...lists(source), ...actions(setState) };
  return { ...flow, ...sending({ state, source, setState, setBusy }) };
}

function lists(source: CreateSource) {
  return {
    modes: createModes(source),
    tools: composerTools(source),
    studio: studioChoices(source),
  };
}

function actions(setState: SetCreate) {
  return {
    ...editor(setState),
    ...navigation(setState),
    ...choices(setState),
    ...sounds(setState),
    ...capture(setState),
  };
}

function sending({ state, source, setState, setBusy }: CreateContext) {
  return {
    toPost: () => toPost(state, setState, setBusy),
    publish: () => publish(state, source, setState),
    close: source.onClose,
  };
}

function editor(setState: SetCreate) {
  return {
    patch: (patch: Partial<AddDraft>) => setState((current) => withDraft(current, patch)),
    patchOffer: nested(setState, "offer"),
    patchPoll: nested(setState, "poll"),
    patchEvent: nested(setState, "event"),
  };
}

function withDraft(current: CreateState, patch: Partial<AddDraft>): CreateState {
  return { ...current, draft: { ...current.draft, ...patch }, notice: "" };
}

function nested<K extends CreateNestedKey>(setState: SetCreate, key: K) {
  return (patch: Partial<AddDraft[K]>) =>
    setState((current) => withDraft(current, { [key]: { ...current.draft[key], ...patch } }));
}

function goTo(setState: SetCreate, screen: CreateScreenKey) {
  return () => setState((current) => withScreen(current, screen));
}

function navigation(setState: SetCreate) {
  const toReview = goTo(setState, "review");
  return {
    review: toReview,
    retake: () => setState(retaken),
    backToReview: toReview,
    leaveEditor: () => setState(leftEditor),
    leaveStudio: goTo(setState, "camera"),
  };
}

function choices(setState: SetCreate) {
  const set = (update: (current: CreateState) => CreateState) => setState(update);
  return {
    chooseMode: (mode: CreateMode) => set((current) => withCreateMode(current, mode)),
    chooseFilter: (filter: FilterId) => set((current) => ({ ...current, filter })),
    openEditor: (editor: AttachmentEditor) => set((current) => openedEditor(current, editor)),
    attach: (kind: ComposerAttachment) => set((current) => attached(current, kind)),
  };
}

function sounds(setState: SetCreate) {
  return {
    openSounds: () => setState(openedSounds),
    leaveSounds: () => setState(leftSounds),
    pickSound: (sound: FeedSoundId | null) => setState((current) => pickedSound(current, sound)),
  };
}

function capture(setState: SetCreate) {
  return {
    captureVideo: (uri: CapturedUri) => setState((current) => withVideo(current, uri)),
    capturePhoto: (uri: CapturedUri) => setState((current) => withPhotoTaken(current, uri)),
    pickPhotos: (uris: CapturedUri[]) => setState((current) => withPhotosPicked(current, uris)),
    detach: () => setState(detached),
  };
}

const bakeNotice = "Le filtre n'a pas pu être appliqué. Réessayez.";

/** Leaves the review; photos get their filter written into the file first. */
function toPost(state: CreateState, setState: SetCreate, setBusy: (busy: boolean) => void) {
  if (state.mode !== "photo") return setState((current) => withScreen(current, "post"));
  setBusy(true);
  bakePhotos(state.draft.photos, state.filter)
    .then((photos) => setState((current) => baked(current, photos)))
    .catch(() => setState((current) => ({ ...current, notice: bakeNotice })))
    .finally(() => setBusy(false));
}

function baked(current: CreateState, photos: PhotoRef[]): CreateState {
  return { ...withScreen(withDraft(current, { photos }), "post"), filter: "none" };
}

const refusedNotice = "Publication refusée. Vérifiez le contenu puis réessayez.";

function publish(state: CreateState, source: CreateSource, setState: SetCreate) {
  if (!sendCreation(state, source)) {
    setState((current) => ({ ...current, notice: refusedNotice }));
    return;
  }
  setState(initialCreate);
  source.onClose();
}
