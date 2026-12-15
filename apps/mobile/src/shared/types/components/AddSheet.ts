import type { AccountKind, EventInput, JobOfferInput, PostInput, VideoInput } from "../index";

export type Props = {
  visible: boolean;
  onClose: () => void;
  accountId: string;
  accountName: string;
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
  onPublishPost: (input: PostInput) => boolean;
  onPublishEvent: (input: EventInput) => boolean;
  onPublishOffer: (input: JobOfferInput) => boolean;
  onPublishVideo: (input: VideoInput) => boolean;
};
