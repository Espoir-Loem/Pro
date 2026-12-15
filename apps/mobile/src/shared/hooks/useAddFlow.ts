import { useState } from "react";
import {
  addChoices,
  emptyAddDraft,
  nextAddStep,
  previousAddStep,
  videoInputOf,
} from "../utils/addFlow";
import { postInputs } from "../utils/addPostFlows";
import type { AddDraft, AddKind, PostKind } from "../types/utils/addFlow";
import type {
  AddFlow,
  AddFlowSource,
  AddFlowState,
  NestedKey,
  Sender,
  SetAddFlow,
} from "../types/hooks/useAddFlow";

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
    patchOffer: nested(setState, "offer"),
    patchPoll: nested(setState, "poll"),
    patchEvent: nested(setState, "event"),
  };
}

function nested<K extends NestedKey>(setState: SetAddFlow, key: K) {
  return (patch: Partial<AddDraft[K]>) =>
    setState((current) => withDraft(current, { [key]: { ...current.draft[key], ...patch } }));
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

function postSender(kind: PostKind): Sender {
  return (draft, source) => {
    const input = postInputs[kind](draft);
    return input !== null && source.onPublishPost(input);
  };
}

const senders: Record<AddKind, Sender> = {
  video: (draft, source) => source.onPublishVideo(videoInputOf(draft)),
  text: (draft, source) => source.onPublishPost({ body: draft.body }),
  photo: postSender("photo"),
  poll: postSender("poll"),
  document: postSender("document"),
  event: (draft, source) => source.onPublishEvent(draft.event),
  offer: (draft, source) => source.onPublishOffer(draft.offer),
};

function send(kind: AddKind, draft: AddDraft, source: AddFlowSource): boolean {
  return senders[kind](draft, source);
}
