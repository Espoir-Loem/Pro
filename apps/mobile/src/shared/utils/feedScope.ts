import type { Account, FeedScope, FeedScopeOption, Video } from "../types";

export const feedScopes: FeedScopeOption[] = [
  { key: "company", label: "Entreprise" },
  { key: "following", label: "Suivi" },
  { key: "for-you", label: "For you" },
];

export function organizationNames(accounts: Account[]): string[] {
  const organizations = accounts.filter((account) => account.kind === "organization");
  return organizations.map((account) => account.name);
}

export function scopeVideos(
  videos: Video[],
  scope: FeedScope,
  following: string[],
  organizations: string[],
): Video[] {
  if (scope === "following") return authorsIn(videos, following);
  if (scope === "company") return authorsIn(videos, organizations);
  return videos;
}

function authorsIn(videos: Video[], authors: string[]): Video[] {
  return videos.filter((video) => authors.includes(video.author));
}
