import type { Video } from "../index";
import type { FeedActionControls } from "../hooks/useFeedActionState";
import type { FeedAction } from "../utils/feedActions";

export type Props = { video: Video; height: number };

export type SceneProps = {
  video: Video;
  commentsOpen: boolean;
  onOpenComments: () => void;
  onCloseComments: () => void;
  actions: FeedActionControls;
};

export type VideoFeedBodyProps = {
  video: Video;
  commentsOpen: boolean;
  setCommentsOpen: (open: boolean) => void;
  actions: FeedActionControls;
};

export type CaptionProps = { video: Video; onOpenComments: () => void };

export type SideActionsProps = {
  video: Video;
  actions: FeedActionControls;
  onOpenComments: () => void;
};

export type SideActionListProps = SideActionsProps & { onShare: () => void };

export type SideActionProps = { action: FeedAction; onPress: () => void };
