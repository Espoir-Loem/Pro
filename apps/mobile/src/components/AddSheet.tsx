import { ScrollView } from "react-native";
import { BottomSheet } from "./BottomSheet";
import { PublishForm } from "./PublishForm";
import { SheetHeader } from "./SheetHeader";

type Props = {
  visible: boolean;
  onClose: () => void;
  accountName: string;
  canPublish: boolean;
  onPublishText: (body: string) => boolean;
};

export function AddSheet({ visible, onClose, accountName, canPublish, onPublishText }: Props) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <SheetHeader onClose={onClose} />
      <ScrollView className="flex-1" contentContainerClassName="gap-3 pb-8">
        <PublishForm {...{ accountName, canPublish, onPublishText }} />
      </ScrollView>
    </BottomSheet>
  );
}
