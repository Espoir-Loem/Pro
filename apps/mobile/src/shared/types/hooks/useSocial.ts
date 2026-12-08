import type {
  Account,
  AppNotification,
  ChatMessage,
  Comment,
  Conversation,
  Video,
  VideoInput,
} from "../index";

export type VideoStore = {
  videos: Video[];
  publishVideo: (input: VideoInput) => boolean;
};

export type CommentStore = {
  comments: Comment[];
  addComment: (videoId: string, body: string, parentId?: string | null) => boolean;
  commentsFor: (videoId: string) => Comment[];
  toggleCommentLike: (commentId: string) => void;
  toggleCommentDislike: (commentId: string) => void;
};

export type ChatTools = {
  messages: ChatMessage[];
  conversations: Conversation[];
  setMessages: (update: (current: ChatMessage[]) => ChatMessage[]) => void;
  setConversations: (update: (current: Conversation[]) => Conversation[]) => void;
};

export type ChatStore = {
  conversations: Conversation[];
  messages: ChatMessage[];
  sendMessage: (conversationId: string, body: string) => boolean;
  markConversationRead: (conversationId: string) => void;
  messagesFor: (conversationId: string) => ChatMessage[];
};

export type NotificationStore = {
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
};

export type FollowStore = {
  following: string[];
  toggleFollow: (author: string) => void;
};

export type SocialState = VideoStore &
  CommentStore &
  ChatStore &
  NotificationStore &
  FollowStore & { unreadNotifications: number };

export type VideoDraft = {
  input: VideoInput;
  account: Account;
  videos: Video[];
  setVideos: (update: (current: Video[]) => Video[]) => void;
};

export type CommentDraft = {
  videoId: string;
  raw: string;
  account: Account;
  comments: Comment[];
  setComments: (update: (current: Comment[]) => Comment[]) => void;
  parentId: string | null;
};
