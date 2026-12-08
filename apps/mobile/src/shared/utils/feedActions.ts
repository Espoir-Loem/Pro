import type { SymbolName } from "../components/AppIcon";
import type { Video } from "../types";

export type FeedActionKey = "like" | "comment" | "save" | "share";

export type FeedActionState = { liked: boolean; saved: boolean };

export type FeedAction = {
  key: FeedActionKey;
  icon: SymbolName;
  label: string;
  value: string;
  active: boolean;
};

export const initialFeedActionState: FeedActionState = { liked: false, saved: false };

export function toggleFeedAction(state: FeedActionState, key: FeedActionKey): FeedActionState {
  if (key === "like") return { ...state, liked: !state.liked };
  if (key === "save") return { ...state, saved: !state.saved };
  return state;
}

export function feedActions(
  video: Video,
  state: FeedActionState = initialFeedActionState,
): FeedAction[] {
  return [likeAction(video, state), commentAction(video), saveAction(state), shareAction()];
}

function commentAction(video: Video): FeedAction {
  return {
    key: "comment",
    icon: "message",
    label: "Commenter",
    value: video.comments,
    active: false,
  };
}

function shareAction(): FeedAction {
  return { key: "share", icon: "square.and.arrow.up", label: "Partager", value: "", active: false };
}

function likeAction(video: Video, state: FeedActionState): FeedAction {
  return {
    key: "like",
    icon: state.liked ? "heart.fill" : "heart",
    label: "J'aime",
    value: video.likes,
    active: state.liked,
  };
}

function saveAction(state: FeedActionState): FeedAction {
  return {
    key: "save",
    icon: state.saved ? "bookmark.fill" : "bookmark",
    label: "Sauvegarder",
    value: "",
    active: state.saved,
  };
}

export function feedActionPress(
  key: FeedActionKey,
  onOpenComments: () => void,
  onToggle: (key: FeedActionKey) => void,
  onShare: () => void,
): () => void {
  if (key === "comment") return onOpenComments;
  if (key === "share") return onShare;
  return () => onToggle(key);
}
