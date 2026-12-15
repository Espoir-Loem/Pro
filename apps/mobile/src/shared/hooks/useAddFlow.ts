import { useState } from "react";
import {
  addChoices,
  emptyAddDraft,
  nextAddStep,
  previousAddStep,
  videoInputOf,
} from "../utils/addFlow";
import type { AddDraft, AddKind } from "../types/utils/addFlow";
import type { JobOfferInput } from "../types";
import type { AddFlow, AddFlowSource, AddFlowState, SetAddFlow } from "../types/hooks/useAddFlow";

function initialState(): AddFlowState {
  return { kind: null, index: 0, draft: emptyAddDraft(), notice: "" };
}

/** State machine of the publishing flow: content list, up to three steps, then the recap. */
export function useAddFlow(source: AddFlowSource): AddFlow {
  const [state, setState] = useState<AddFlowState>(initialState);
  return {
    ...state,
    choices: addChoices(source),
    ...navigation(setState),
    ...editing(setState),
    publish: () => publish(state, source, setState),
  };
}

function navigation(setState: SetAddFlow) {
  return {
    choose: (kind: AddKind) => setState((current) => ({ ...current, kind, index: 0 })),
    back: () => setState(stepBack),
    next: () => setState(stepForward),
    goTo: (index: number) => setState((current) => ({ ...current, index })),
  };
}

function stepBack(current: AddFlowState): AddFlowState {
  const index = previousAddStep(current.index);
  if (index === null) return { ...current, kind: null, index: 0, notice: "" };
  return { ...current, index, notice: "" };
}

function stepForward(current: AddFlowState): AddFlowState {
  if (current.kind === null) return current;
  return { ...current, index: nextAddStep(current.kind, current.index) };
}

function editing(setState: SetAddFlow) {
  return {
    patch: (patch: Partial<AddDraft>) => setState((current) => withDraft(current, patch)),
    patchOffer: (patch: Partial<JobOfferInput>) =>
      setState((current) => withDraft(current, { offer: { ...current.draft.offer, ...patch } })),
  };
}

function withDraft(current: AddFlowState, patch: Partial<AddDraft>): AddFlowState {
  return { ...current, draft: { ...current.draft, ...patch }, notice: "" };
}

const refusedNotice = "Publication refusée. Vérifiez les étapes puis réessayez.";

function publish(state: AddFlowState, source: AddFlowSource, setState: SetAddFlow) {
  if (state.kind === null) return;
  if (!send(state.kind, state.draft, source)) {
    setState((current) => ({ ...current, notice: refusedNotice }));
    return;
  }
  setState(initialState);
  source.onClose();
}

function send(kind: AddKind, draft: AddDraft, source: AddFlowSource): boolean {
  if (kind === "video") return source.onPublishVideo(videoInputOf(draft));
  if (kind === "text") return source.onPublishText(draft.body);
  return source.onPublishOffer(draft.offer);
}
