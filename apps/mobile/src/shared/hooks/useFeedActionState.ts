import { useState } from "react";
import { initialFeedActionState, toggleFeedAction } from "../utils/feedActions";
import type { FeedActionKey, FeedActionState } from "../types/utils/feedActions";
import type { FeedActionControls } from "../types/hooks/useFeedActionState";

export function useFeedActionState(): FeedActionControls {
  const [state, setState] = useState<FeedActionState>(initialFeedActionState);
  const toggle = (key: FeedActionKey) => setState((current) => toggleFeedAction(current, key));
  return { state, toggle };
}
