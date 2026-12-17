import type { Video } from "../types";
import type { FeedActionKey, FeedActionState, FeedAction } from "../types/utils/feedActions";

export const initialFeedActionState: FeedActionState = { liked: false, saved: false };

export function toggleFeedAction(state: FeedActionState, key: FeedActionKey): FeedActionState {
  if (key === "like") return { ...state, liked: !state.liked };
  if (key === "save") return { ...state, saved: !state.saved };
  return state;
}

export function feedActions(
  video: Pick<Video, "likes" | "comments">,
  state: FeedActionState = initialFeedActionState,
  comments: string = video.comments,
): FeedAction[] {
  return [likeAction(video, state), commentAction(comments), saveAction(state), shareAction()];
}

function commentAction(comments: string): FeedAction {
  return { key: "comment", icon: "message", label: "Commenter", value: comments, active: false };
}

function shareAction(): FeedAction {
  return { key: "share", icon: "square.and.arrow.up", label: "Partager", value: "", active: false };
}

function likeAction(video: Pick<Video, "likes" | "comments">, state: FeedActionState): FeedAction {
  return {
    key: "like",
    icon: state.liked ? "heart.fill" : "heart",
    label: "J'aime",
    value: countPlus(video.likes, state.liked ? 1 : 0),
    active: state.liked,
  };
}

export function countPlus(value: string, delta: number): string {
  const digits = Number(value.replace(/\D/g, ""));
  const total = (Number.isFinite(digits) ? digits : 0) + delta;
  return formatCount(Math.max(0, total));
}

function formatCount(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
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
