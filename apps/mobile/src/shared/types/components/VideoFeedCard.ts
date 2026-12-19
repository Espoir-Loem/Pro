import type { Video } from "../index";
import type { SocialState } from "../hooks/useSocial";
import type { FeedActionControls } from "../hooks/useFeedActionState";
import type { FeedAction } from "../utils/feedActions";

export type Props = {
  video: Video;
  height: number;
  social: SocialState;
  active: boolean;
  warm: boolean;
};

export type VideoFeedContentProps = {
  video: Video;
  social: SocialState;
  active: boolean;
  warm: boolean;
};

export type SceneProps = {
  video: Video;
  social: SocialState;
  active: boolean;
  warm: boolean;
  commentsOpen: boolean;
  onOpenComments: () => void;
  onCloseComments: () => void;
  actions: FeedActionControls;
};

export type VideoFeedBodyProps = {
  video: Video;
  social: SocialState;
  active: boolean;
  warm: boolean;
  commentsOpen: boolean;
  setCommentsOpen: (open: boolean) => void;
  actions: FeedActionControls;
};

export type CaptionProps = { video: Video; onOpenComments: () => void };

export type SideActionsProps = {
  video: Video;
  actions: FeedActionControls;
  onOpenComments: () => void;
  commentCount: string;
};

export type SideActionListProps = SideActionsProps & { onShare: () => void };

export type SideActionProps = { action: FeedAction; onPress: () => void };
