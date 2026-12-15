import { ScrollView, Text, View } from "react-native";
import { jobFilterGroups } from "../utils/jobFilters";
import type { Props } from "../types/components/JobFilterSheet";
import { BottomSheet } from "./BottomSheet";
import { JobFilterGroupField } from "./JobFilterGroupField";
import { PublishButton } from "./PublishButton";
import { SheetHeader } from "./SheetHeader";

export function JobFilterSheet({ picker }: Props) {
  if (!picker.open) return null;
  return (
    <BottomSheet visible onClose={picker.close}>
      <SheetHeader onClose={picker.close}>
        <Text className="text-xl font-extrabold text-ink">Filtres</Text>
      </SheetHeader>
      <ScrollView className="flex-1" contentContainerClassName="gap-5 pb-4">
        {jobFilterGroups.map((group) => (
          <JobFilterGroupField
            key={group.field}
            group={group}
            draft={picker.draft}
            onToggle={picker.toggle}
          />
        ))}
      </ScrollView>
      <View className="pt-2 pb-6">
        <PublishButton label="Valider" disabled={false} onPress={picker.apply} />
      </View>
    </BottomSheet>
  );
}
