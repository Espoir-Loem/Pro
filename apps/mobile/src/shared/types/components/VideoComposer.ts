import type { VideoInput } from "../index";

export type Props = {
  accountName: string;
  canPublish: boolean;
  onPublish: (input: VideoInput) => boolean;
};
