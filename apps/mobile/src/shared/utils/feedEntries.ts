import type { TextPost, Video } from "../types";
import type { FeedEntry } from "../types/utils/feedEntries";

const postEvery = 3;

/** Videos and posts woven into one feed: a post after every three videos, the rest at the end. */
export function feedEntries(videos: readonly Video[], posts: readonly TextPost[]): FeedEntry[] {
  const entries: FeedEntry[] = [];
  const queue = [...posts];
  videos.forEach((video, index) => {
    entries.push({ kind: "video", video });
    if ((index + 1) % postEvery === 0) pushPost(entries, queue);
  });
  for (const post of queue) entries.push({ kind: "post", post });
  return entries;
}

function pushPost(entries: FeedEntry[], queue: TextPost[]): void {
  const post = queue.shift();
  if (post !== undefined) entries.push({ kind: "post", post });
}
