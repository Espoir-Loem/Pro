import type { SymbolName } from "../components/AppIcon";
import type { Video } from "../types";

export type FeedActionKey = "like" | "comment" | "save" | "share";

export type FeedAction = {
  key: FeedActionKey;
  icon: SymbolName;
  label: string;
  value: string;
};

export function feedActions(video: Video): FeedAction[] {
  return [
    { key: "like", icon: "heart", label: "J'aime", value: video.likes },
    { key: "comment", icon: "message", label: "Commenter", value: video.comments },
    { key: "save", icon: "bookmark", label: "Sauvegarder", value: "" },
    { key: "share", icon: "square.and.arrow.up", label: "Partager", value: "" },
  ];
}

export function feedActionPress(
  key: FeedActionKey,
  onOpenComments: () => void,
): (() => void) | undefined {
  return key === "comment" ? onOpenComments : undefined;
}
