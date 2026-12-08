export type TabKey =
  "feed" | "job" | "add" | "chat" | "event" | "search" | "notifications" | "profile";

export type Video = {
  id: string;
  author: string;
  initials: string;
  trade: string;
  city: string;
  caption: string;
  duration: string;
  publishedAt: string;
  likes: string;
  comments: string;
  poster: string;
  posterDeep: string;
};

export type Person = {
  id: string;
  name: string;
  initials: string;
  trade: string;
  city: string;
  note: string;
};

export type Conversation = {
  id: string;
  name: string;
  initials: string;
  trade: string;
  preview: string;
  time: string;
  unread: number;
};

export type Stat = {
  label: string;
  value: string;
};

export type AccountKind = "personal" | "organization";
export type AccountRole = "owner" | "admin" | "editor" | "recruiter" | "member";
export type JobContract = "CDI" | "CDD" | "Stage" | "Mission";

export type Account = {
  id: string;
  kind: AccountKind;
  name: string;
  initials: string;
  trade: string;
  city: string;
  bio: string;
  verified: boolean;
  role: AccountRole;
  organizationId: string | null;
  parentId: string | null;
  followers: string;
  views: string;
  videoCount: number;
};

export type AccountInput = {
  kind: AccountKind;
  name: string;
  trade: string;
  city: string;
  parentId: string | null;
};

export type TextPost = {
  id: string;
  accountId: string;
  body: string;
  publishedAt: string;
  likes: string;
  comments: string;
};

export type JobOffer = {
  id: string;
  accountId: string;
  title: string;
  trade: string;
  city: string;
  contract: JobContract;
  description: string;
  publishedAt: string;
};

export type JobOfferInput = {
  title: string;
  trade: string;
  city: string;
  contract: JobContract;
  description: string;
};
