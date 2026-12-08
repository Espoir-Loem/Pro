import { commentTree } from "../utils/comments";
import type { CommentPanelInput, CommentPanelModel } from "../types/hooks/useCommentPanel";
import { useCommentComposer } from "./useCommentComposer";

export function useCommentPanel({ videoId, social }: CommentPanelInput): CommentPanelModel {
  const composer = useCommentComposer(videoId, social);
  return {
    comments: commentTree(social.commentsFor(videoId), videoId),
    like: social.toggleCommentLike,
    dislike: social.toggleCommentDislike,
    ...composer,
  };
}
