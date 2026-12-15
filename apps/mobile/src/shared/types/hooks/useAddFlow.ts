import type { EventInput, JobOfferInput, PollInput } from "../index";
import type { Props as AddSheetProps } from "../components/AddSheet";
import type { AddChoice, AddDraft, AddKind } from "../utils/addFlow";

export type AddFlowSource = Omit<AddSheetProps, "visible" | "accountId">;

export type AddFlowState = {
  kind: AddKind | null;
  index: number;
  draft: AddDraft;
  notice: string;
};

export type AddFlow = AddFlowState & {
  choices: AddChoice[];
  choose: (kind: AddKind) => void;
  back: () => void;
  next: () => void;
  goTo: (index: number) => void;
  patch: (patch: Partial<AddDraft>) => void;
  patchOffer: (patch: Partial<JobOfferInput>) => void;
  patchPoll: (patch: Partial<PollInput>) => void;
  patchEvent: (patch: Partial<EventInput>) => void;
  publish: () => void;
};

export type SetAddFlow = (update: (current: AddFlowState) => AddFlowState) => void;

export type NestedKey = "offer" | "poll" | "event";

export type Sender = (draft: AddDraft, source: AddFlowSource) => boolean;
