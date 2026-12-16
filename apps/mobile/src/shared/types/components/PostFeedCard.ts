import type { TextPost } from "../index";
import type { SymbolName } from "./AppIcon";

/** Full-screen feed page of a post, with its author and follow state resolved. */
export type PostFeedCardProps = {
  post: TextPost;
  author: string;
  role: string;
  following: boolean;
  onFollow: () => void;
  height: number;
};

/** Avatar, name, function and follow pill of a text post card. */
export type AuthorRowProps = {
  author: string;
  role: string;
  following: boolean;
  onFollow: () => void;
};

/** Secondary card holding the publication date. */
export type DateChipProps = { date: string };

/** Share and favorite row of a text post card. */
export type ActionRowProps = { body: string };

/** One round action button of the row. */
export type IconButtonProps = { icon: SymbolName; label: string; onPress: () => void };

/** Follow pill of the row. */
export type FollowButtonProps = { onPress: () => void };
