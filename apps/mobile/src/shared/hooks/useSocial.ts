import { useState } from "react";
import { registerVideoSource } from "../data/videoSources";
import type { Dispatch, SetStateAction } from "react";
import {
  chatMessages as seedMessages,
  conversations as seedConversations,
  notifications as seedNotifications,
  videos as seedVideos,
} from "../data";
import { comments as seedComments } from "../data/comments";
import {
  checkMessage,
  clockLabel,
  makeMessage,
  messagesFor,
  updateConversation,
} from "../utils/chat";
import {
  checkComment,
  commentsFor,
  makeComment,
  toggleCommentDislike,
  toggleCommentLike,
} from "../utils/comments";
import { nextId } from "../utils/identity";
import { toggleItem } from "../utils/list";
import { markAllRead, markRead, unreadCount } from "../utils/notifications";
import { checkVideoCaption, makeVideo } from "../utils/videoPost";
import type { Account, ChatMessage, Comment, Conversation, Video } from "../types";
import type {
  ChatStore,
  ChatTools,
  CommentDraft,
  CommentStore,
  FollowStore,
  NotificationStore,
  SocialState,
  VideoDraft,
  VideoStore,
} from "../types/hooks/useSocial";

export function useSocial(account: Account): SocialState {
  const videos = useVideoStore(account);
  const comments = useCommentStore(account);
  const chat = useChatStore();
  const notices = useNotificationStore();
  const follows = useFollowStore();
  const unread = unreadCount(notices.notifications);
  return { ...videos, ...comments, ...chat, ...notices, ...follows, unreadNotifications: unread };
}

function useVideoStore(account: Account): VideoStore {
  const [videos, setVideos] = useState<Video[]>(seedVideos);
  return { videos, publishVideo: (input) => addVideo({ input, account, videos, setVideos }) };
}

function addVideo({ input, account, videos, setVideos }: VideoDraft): boolean {
  const check = checkVideoCaption(input.caption);
  if (!check.ok) return false;
  const id = nextId("v", videoIds(videos));
  const video = makeVideo({ ...input, caption: check.caption }, account, id, now());
  if (input.source) registerVideoSource(id, input.source);
  setVideos((current) => [video, ...current]);
  return true;
}

function videoIds(videos: Video[]): string[] {
  return videos.map((video) => video.id);
}

function useCommentStore(account: Account): CommentStore {
  const [comments, setComments] = useState<Comment[]>(seedComments);
  return {
    comments,
    addComment: commentAdder(comments, setComments, account),
    commentsFor: (videoId) => commentsFor(comments, videoId),
    toggleCommentLike: (id) => setComments((current) => toggleCommentLike(current, id)),
    toggleCommentDislike: (id) => setComments((current) => toggleCommentDislike(current, id)),
  };
}

function commentAdder(
  comments: Comment[],
  setComments: Dispatch<SetStateAction<Comment[]>>,
  account: Account,
): CommentStore["addComment"] {
  return (videoId, raw, parentId = null) =>
    appendComment({ videoId, raw, account, comments, setComments, parentId });
}

function appendComment(draft: CommentDraft): boolean {
  const check = checkComment(draft.raw);
  if (!check.ok) return false;
  if (!hasValidParent(draft.comments, draft.videoId, draft.parentId)) return false;
  return insertComment(draft, check.body);
}

function insertComment(draft: CommentDraft, body: string): boolean {
  const id = nextId("c", commentIds(draft.comments));
  const meta = { id, publishedAt: now() };
  const comment = makeComment(body, draft.videoId, draft.account, meta, draft.parentId);
  draft.setComments((current) => [comment, ...current]);
  return true;
}

function hasValidParent(comments: Comment[], videoId: string, parentId: string | null): boolean {
  if (parentId === null) return true;
  return comments.some((comment) => comment.id === parentId && comment.videoId === videoId);
}

function commentIds(comments: Comment[]): string[] {
  return comments.map((comment) => comment.id);
}

function useChatStore(): ChatStore {
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [messages, setMessages] = useState<ChatMessage[]>(seedMessages);
  return chatStore({ messages, conversations, setMessages, setConversations });
}

function chatStore(tools: ChatTools): ChatStore {
  return {
    conversations: tools.conversations,
    messages: tools.messages,
    sendMessage: (conversationId, raw) => send(tools, conversationId, raw),
    markConversationRead: (id) => markConversationRead(tools, id),
    messagesFor: (id) => messagesFor(tools.messages, id),
  };
}

function markConversationRead({ setConversations }: ChatTools, id: string): void {
  setConversations((current) => updateConversation(current, id, { unread: 0 }));
}

function send(tools: ChatTools, conversationId: string, raw: string): boolean {
  const check = checkMessage(raw);
  if (!check.ok) return false;
  const message = buildMessage(tools.messages, conversationId, check.body);
  tools.setMessages((current) => [...current, message]);
  markSent(tools, conversationId, check.body);
  return true;
}

function buildMessage(messages: ChatMessage[], conversationId: string, body: string): ChatMessage {
  const sentAt = now();
  return makeMessage(body, conversationId, { id: nextId("m", messageIds(messages)), sentAt });
}

function markSent({ setConversations }: ChatTools, conversationId: string, body: string): void {
  const patch = { preview: body, time: clockLabel(new Date()), unread: 0 };
  setConversations((current) => updateConversation(current, conversationId, patch));
}

function messageIds(messages: ChatMessage[]): string[] {
  return messages.map((message) => message.id);
}

function useNotificationStore(): NotificationStore {
  const [notifications, setNotifications] = useState(seedNotifications);
  return {
    notifications,
    markNotificationRead: (id) => setNotifications((current) => markRead(current, id)),
    markAllNotificationsRead: () => setNotifications(markAllRead),
  };
}

function useFollowStore(): FollowStore {
  const [following, setFollowing] = useState<string[]>([]);
  const toggleFollow = (author: string) => setFollowing((current) => toggleItem(current, author));
  return { following, toggleFollow };
}

function now(): string {
  return new Date().toISOString();
}
