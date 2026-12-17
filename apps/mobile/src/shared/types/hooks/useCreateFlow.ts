import type {
  AccountKind,
  CapturedUri,
  EventInput,
  JobOfferInput,
  PollInput,
  PostInput,
  VideoInput,
} from "../index";
import type { AddDraft } from "../utils/addFlow";
import type {
  AttachmentEditor,
  ComposerAttachment,
  CreateMode,
  CreateState,
  ModeChoice,
  StudioChoice,
  ToolChoice,
} from "../utils/createFlow";
import type { FeedSoundId } from "../utils/feedSound";
import type { FilterId } from "../utils/filters";
import type { CustomFilter } from "../utils/customFilters";

export type CreateSource = {
  onClose: () => void;
  accountName: string;
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
  onPublishPost: (input: PostInput) => boolean;
  onPublishEvent: (input: EventInput) => boolean;
  onPublishOffer: (input: JobOfferInput) => boolean;
  onPublishVideo: (input: VideoInput) => boolean;
};

export type DraftEditor = {
  draft: AddDraft;
  patch: (patch: Partial<AddDraft>) => void;
  patchOffer: (patch: Partial<JobOfferInput>) => void;
  patchPoll: (patch: Partial<PollInput>) => void;
  patchEvent: (patch: Partial<EventInput>) => void;
};

export type CreateFlow = CreateState &
  DraftEditor & {
    modes: ModeChoice[];
    tools: ToolChoice[];
    studio: StudioChoice[];
    busy: boolean;
    chooseMode: (mode: CreateMode) => void;
    chooseFilter: (filter: FilterId) => void;
    pickCustomFilter: (id: string | null) => void;
    saveCustomFilter: (preset: CustomFilter) => void;
    deleteCustomFilter: (id: string) => void;
    openSounds: () => void;
    leaveSounds: () => void;
    pickSound: (sound: FeedSoundId | null) => void;
    captureVideo: (uri: CapturedUri) => void;
    capturePhoto: (uri: CapturedUri) => void;
    pickPhotos: (uris: CapturedUri[]) => void;
    review: () => void;
    retake: () => void;
    toPost: () => void;
    backToReview: () => void;
    openEditor: (editor: AttachmentEditor) => void;
    attach: (kind: ComposerAttachment) => void;
    leaveEditor: () => void;
    leaveStudio: () => void;
    detach: () => void;
    publish: () => void;
    close: () => void;
  };

export type SetCreate = (update: (current: CreateState) => CreateState) => void;

export type CreateNestedKey = "offer" | "poll" | "event";

export type CreateContext = {
  state: CreateState;
  source: CreateSource;
  setState: SetCreate;
  setBusy: (busy: boolean) => void;
};
