import { ScrollView } from "react-native";
import { useAddFlow } from "../hooks/useAddFlow";
import type { Props } from "../types/components/AddSheet";
import type { AddFlowViewProps } from "../types/components/AddFlow";
import { AddChoiceList } from "./AddChoiceList";
import { AddWizard } from "./AddWizard";
import { BottomSheet } from "./BottomSheet";
import { SheetHeader } from "./SheetHeader";

export function AddSheet(props: Props) {
  return (
    <BottomSheet visible={props.visible} onClose={props.onClose}>
      <SheetHeader onClose={props.onClose} />
      <AddFlowRoot key={props.accountId} {...props} />
    </BottomSheet>
  );
}

function AddFlowRoot(props: Props) {
  const flow = useAddFlow(props);
  return <AddFlowView flow={flow} accountName={props.accountName} />;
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
