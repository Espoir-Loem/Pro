import type { FeedScope, TextPost, Video } from "../index";
import type { SocialState } from "../hooks/useSocial";

/** One full-screen page of the feed: a video or a text, photo or document post. */
export type FeedEntry = { kind: "video"; video: Video } | { kind: "post"; post: TextPost };

/** Props of the scoped feed holding both videos and posts. */
export type ScopedFeedProps = {
  source: Video[];
  posts: TextPost[];
  social: SocialState;
  scope: FeedScope;
};

/** Props of the paging list once entries are woven. */
export type FeedPagesProps = {
  pageHeight: number;
  entries: FeedEntry[];
  onEndReached: () => void;
  social: SocialState;
};
