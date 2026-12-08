import { ScrollView } from "react-native";
import { BottomSheet } from "./BottomSheet";
import { PublishForm } from "./PublishForm";
import { SheetHeader } from "./SheetHeader";
import type { Props } from "../types/components/AddSheet";

export function AddSheet(props: Props) {
  return <AddSheetFrame {...props} />;
}

function publishProps(props: Props) {
  return {
    accountName: props.accountName,
    accountKind: props.accountKind,
    canPublish: props.canPublish,
    canPublishOffer: props.canPublishOffer,
    onPublishText: props.onPublishText,
    onPublishOffer: props.onPublishOffer,
    onPublishVideo: props.onPublishVideo,
  };
}

function AddSheetFrame(props: Props) {
  return (
    <BottomSheet visible={props.visible} onClose={props.onClose}>
      <SheetHeader onClose={props.onClose} />
      <ScrollView className="flex-1" contentContainerClassName="gap-3 pb-8">
        <PublishForm key={props.accountId} {...publishProps(props)} />
      </ScrollView>
    </BottomSheet>
  );
}
