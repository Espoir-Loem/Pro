import { useState } from "react";
import { initialFeedActionState, toggleFeedAction } from "../utils/feedActions";
import type { FeedActionKey, FeedActionState } from "../utils/feedActions";

export function useFeedActionState() {
  const [state, setState] = useState<FeedActionState>(initialFeedActionState);
  const toggle = (key: FeedActionKey) => setState((current) => toggleFeedAction(current, key));
  return { state, toggle };
}
