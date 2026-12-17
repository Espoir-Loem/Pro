import type { ChatAttachment } from "./utils/chatAttachment";
import type { VoiceNote } from "./utils/voiceNote";
import type { FilterId } from "./utils/filters";
import type { FeedSoundId } from "./utils/feedSound";
export type TabKey =
  "feed" | "job" | "add" | "chat" | "event" | "search" | "notifications" | "profile";

export type FeedScope = "for-you" | "following" | "company";

export type FeedScopeOption = { key: FeedScope; label: string };

import type { VideoTrim } from "./utils/videoEdit";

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
  source?: CapturedUri;
  /** Look applied when the filmed video plays; the file itself stays untouched. */
  filter?: FilterId;
  /** Kept part of the filmed video when it plays, set at creation. */
  trim?: VideoTrim;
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

export type JobSchedule = "Temps plein" | "Temps partiel";

export type JobWorkplace = "Sur place" | "Hybride" | "À distance";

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
  mascot: AnimalKind | null;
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
  attachment?: PostAttachment;
};

/** Local file of a photo or video taken with the camera. */
export type CapturedUri =
  `${"file" | "blob" | "data" | "content" | "ph" | "http" | "https"}:${string}`;

/** Sample photo or photo taken with the camera. */
export type PhotoRef = PlaceholderKey | CapturedUri;

export type SharedDocument = {
  id: string;
  title: string;
  kind: string;
  pages: number;
  uri?: string;
  size?: number;
};

export type PostAttachment =
  | { kind: "photo"; photos: PhotoRef[] }
  | { kind: "poll"; options: string[]; days: number }
  | { kind: "document"; document: SharedDocument };

export type PostInput = { body: string; attachment?: PostAttachment };

export type PollInput = { question: string; options: string[]; days: number };

export type JobOffer = {
  id: string;
  accountId: string;
  title: string;
  trade: string;
  city: string;
  contract: JobContract;
  schedule: JobSchedule;
  workplace: JobWorkplace;
  description: string;
  deadline: string;
  salary: SalaryRange;
  publishedAt: string;
};

export type SalaryRange = { min: number; max: number };

export type JobOfferInput = {
  title: string;
  trade: string;
  city: string;
  contract: JobContract;
  schedule: JobSchedule;
  workplace: JobWorkplace;
  description: string;
  deadline: string;
  salaryMin: string;
  salaryMax: string;
};

export type TextStyleName = "plain" | "bold" | "italic" | "code";

export type RichTextSegment = {
  text: string;
  style: TextStyleName;
};

export type Comment = {
  id: string;
  videoId: string;
  author: string;
  initials: string;
  body: string;
  publishedAt: string;
  parentId: string | null;
  likeCount: number;
  liked: boolean;
  dislikeCount: number;
  disliked: boolean;
  mascot: AnimalKind | null;
  voice?: VoiceNote;
};

export type CommentNode = {
  comment: Comment;
  replies: CommentNode[];
};

export type ChatMessage = {
  id: string;
  conversationId: string;
  author: "me" | "them";
  body: string;
  sentAt: string;
  attachment?: ChatAttachment;
};

export type NotificationKind = "comment" | "like" | "follow" | "job";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export type VideoPoster = {
  id: string;
  poster: string;
  posterDeep: string;
};

export type VideoInput = {
  caption: string;
  poster: string;
  posterDeep: string;
  source?: CapturedUri;
  /** Look applied when the filmed video plays; the file itself stays untouched. */
  filter?: FilterId;
  /** Sound laid over the filmed video when it plays, chosen at creation. */
  sound?: FeedSoundId;
  /** Kept part of the filmed video when it plays, chosen at creation. */
  trim?: VideoTrim;
};

export type CommentCheck = { ok: true; body: string } | { ok: false; reason: "empty" | "too_long" };

export type MessageCheck = { ok: true; body: string } | { ok: false; reason: "empty" | "too_long" };

export type CaptionCheck =
  { ok: true; caption: string } | { ok: false; reason: "empty" | "too_long" };

export type CompanyItem =
  | { kind: "video"; video: Video }
  | { kind: "post"; post: TextPost }
  | { kind: "offer"; offer: JobOffer };

export type AnimalKind = "chat" | "renard" | "hibou" | "panda" | "grenouille" | "pieuvre";

export type Mascot = {
  animal: AnimalKind;
  background: string;
};

export type PlaceholderKey =
  | "workspace-wood"
  | "laptop-work"
  | "design-desk"
  | "city-street"
  | "dark-desk"
  | "typewriter"
  | "camera"
  | "laptop-cafe"
  | "coffee"
  | "notebook"
  | "event-cover-1"
  | "event-cover-2"
  | "event-cover-3";

export type PortfolioWork = { id: string; title: string; detail: string; cover: PlaceholderKey };

export type Experience = {
  id: string;
  role: string;
  organization: string;
  period: string;
  current: boolean;
};

export type Portfolio = {
  cover: PlaceholderKey;
  headline: string;
  works: PortfolioWork[];
  experiences: Experience[];
};

export type Event = {
  id: string;
  title: string;
  host: string;
  place: string;
  startsAt: string;
  trade: string;
  cover: PlaceholderKey;
  attendees: number;
};

export type EventInput = {
  title: string;
  trade: string;
  place: string;
  date: string;
  time: string;
  cover: PlaceholderKey;
};
