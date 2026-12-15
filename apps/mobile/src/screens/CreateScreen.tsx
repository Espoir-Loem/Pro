import { router } from "expo-router";
import { CameraStage } from "../shared/components/CameraStage";
import { CreateForm } from "../shared/components/CreateForm";
import { useApp } from "../shared/hooks/useApp";
import { useCreatePage } from "../shared/hooks/useCreatePage";
import { addSheetProps } from "../shared/utils/addSheet";

/** Page opened by the add tab: camera first, every other kind of post one swipe away. */
export function CreateScreen() {
  const { accounts, social, events } = useApp();
  const close = () => router.back();
  const page = useCreatePage({ ...addSheetProps(accounts, social, events), onClose: close });
  const Stage = page.camera ? CameraStage : CreateForm;
  return <Stage page={page} accountName={accounts.activeAccount.name} onClose={close} />;
}
