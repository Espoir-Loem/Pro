import type { AccountKind, JobOfferInput, VideoInput } from "../index";
import type { TextCounter } from "../utils/textPost";

export type Props = {
  accountName: string;
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
  onPublishText: (body: string) => boolean;
  onPublishOffer: (input: JobOfferInput) => boolean;
  onPublishVideo: (input: VideoInput) => boolean;
};

export type Mode = "video" | "text" | "offer";

export type BodyProps = Props & { mode: Mode };

export type TextBodyProps = Props & {
  body: string;
  setBody: (value: string) => void;
  notice: string;
  setNotice: (value: string) => void;
  counter: TextCounter;
};

export type PickerProps = { mode: Mode; onSelect: (mode: Mode) => void; showOffer: boolean };

export type ModeChipProps = {
  label: string;
  value: Mode;
  mode: Mode;
  onSelect: (mode: Mode) => void;
};
