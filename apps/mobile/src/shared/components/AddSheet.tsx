import { ScrollView } from "react-native";
import type { AccountKind, JobOfferInput } from "../types";
import { BottomSheet } from "./BottomSheet";
import { PublishForm } from "./PublishForm";
import { SheetHeader } from "./SheetHeader";

type Props = {
  visible: boolean;
  onClose: () => void;
  accountId: string;
  accountName: string;
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
  onPublishText: (body: string) => boolean;
  onPublishOffer: (input: JobOfferInput) => boolean;
};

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
