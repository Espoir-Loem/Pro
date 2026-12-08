import type { AccountKind, JobOfferInput, VideoInput } from "../index";

export type Props = {
  visible: boolean;
  onClose: () => void;
  accountId: string;
  accountName: string;
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
  onPublishText: (body: string) => boolean;
  onPublishOffer: (input: JobOfferInput) => boolean;
  onPublishVideo: (input: VideoInput) => boolean;
};
