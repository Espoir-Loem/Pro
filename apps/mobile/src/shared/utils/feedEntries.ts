import type { Account, TextPost, Video } from "../types";
import type { FeedEntry } from "../types/utils/feedEntries";

const postEvery = 3;

/** Name of the account that wrote a post, or the app name when it is unknown. */
export function authorOfPost(post: TextPost, accounts: readonly Account[]): string {
  return accounts.find((account) => account.id === post.accountId)?.name ?? "Pro";
}

/** Function shown under the author name: the trade of the account, or its sector for a company. */
export function roleOfPost(post: TextPost, accounts: readonly Account[]): string {
  return accounts.find((account) => account.id === post.accountId)?.trade ?? "";
}

/** Hashtags written in a post body, without the hash and without duplicates. */
export function tagsOf(body: string): string[] {
  const matches = body.match(/#[\p{L}\p{N}_]+/gu) ?? [];
  return [...new Set(matches.map((tag) => tag.slice(1)))];
}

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
