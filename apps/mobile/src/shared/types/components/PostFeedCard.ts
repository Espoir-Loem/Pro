import type { TextPost } from "../index";
import type { SocialState } from "../hooks/useSocial";
import type { FeedActionControls } from "../hooks/useFeedActionState";

/** Full-screen feed page of a post, with its author and follow state resolved. */
export type PostFeedCardProps = {
  post: TextPost;
  author: string;
  role: string;
  following: boolean;
  onFollow: () => void;
  height: number;
  social: SocialState;
  active: boolean;
};

export type PostSceneProps = PostFeedCardProps & {
  commentsOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  actions: FeedActionControls;
};

export type PostMediaProps = { post: TextPost; height: number };

export type PostCaptionProps = {
  post: TextPost;
  author: string;
  following: boolean;
  onFollow: () => void;
  onOpen: () => void;
};

export type PostSideProps = {
  post: TextPost;
  author: string;
  social: SocialState;
  actions: FeedActionControls;
  onOpen: () => void;
};
