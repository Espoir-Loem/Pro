import { ScrollView } from "react-native";
import { useAddFlow } from "../hooks/useAddFlow";
import type { Props } from "../types/components/AddSheet";
import type { AddFlowViewProps } from "../types/components/AddFlow";
import { AddChoiceList } from "./AddChoiceList";
import { AddWizard } from "./AddWizard";
import { BottomSheet } from "./BottomSheet";
import { SheetHeader } from "./SheetHeader";

export function AddSheet(props: Props) {
  return <AddSheetBody key={props.accountId} {...props} />;
}

function AddSheetBody(props: Props) {
  const flow = useAddFlow(props);
  const onBack = flow.kind === null ? undefined : flow.back;
  return (
    <BottomSheet visible={props.visible} onClose={props.onClose} onBack={onBack}>
      <SheetHeader onClose={props.onClose} />
      <AddFlowView flow={flow} accountName={props.accountName} />
    </BottomSheet>
  );
}

function AddFlowView({ flow, accountName }: AddFlowViewProps) {
  if (flow.kind !== null)
    return <AddWizard flow={{ ...flow, kind: flow.kind }} accountName={accountName} />;
  return (
    <ScrollView className="flex-1" contentContainerClassName="pb-8">
      <AddChoiceList choices={flow.choices} accountName={accountName} onChoose={flow.choose} />
    </ScrollView>
  );
}
