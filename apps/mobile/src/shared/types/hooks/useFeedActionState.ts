import type { FeedActionKey, FeedActionState } from "../utils/feedActions";

export type FeedActionControls = {
  state: FeedActionState;
  toggle: (key: FeedActionKey) => void;
};
