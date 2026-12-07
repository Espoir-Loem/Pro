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
