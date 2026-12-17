import { router } from "expo-router";
import { CameraStage } from "../shared/components/CameraStage";
import { ComposeStage } from "../shared/components/ComposeStage";
import { EditorStage } from "../shared/components/EditorStage";
import { PostStage } from "../shared/components/PostStage";
import { ReviewStage } from "../shared/components/ReviewStage";
import { SoundStage } from "../shared/components/SoundStage";
import { StudioStage } from "../shared/components/StudioStage";
import { useApp } from "../shared/hooks/useApp";
import { useCreateFlow } from "../shared/hooks/useCreateFlow";
import { addSheetProps } from "../shared/utils/addSheet";
import { isEditorScreen } from "../shared/utils/createFlow";

const stages = {
  camera: CameraStage,
  review: ReviewStage,
  post: PostStage,
  compose: ComposeStage,
  sounds: SoundStage,
  studio: StudioStage,
};

/** Page opened by the add tab: TikTok camera for video and photo, LinkedIn composer for text. */
export function CreateScreen() {
  const { accounts, social, events } = useApp();
  const close = () => router.back();
  const flow = useCreateFlow({ ...addSheetProps(accounts, social, events), onClose: close });
  const accountName = accounts.activeAccount.name;
  if (isEditorScreen(flow.screen)) {
    return <EditorStage flow={flow} accountName={accountName} editor={flow.screen} />;
  }
  const Stage = stages[flow.screen];
  return <Stage flow={flow} accountName={accountName} />;
}
