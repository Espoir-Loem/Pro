import { View } from "react-native";
import type { GroupProps } from "../types/components/JobFilterSheet";
import { JobFilterTag } from "./JobFilterChip";
import { FieldLabel } from "./FieldLabel";

export function JobFilterGroupField({ group, draft, onToggle }: GroupProps) {
  return (
    <View className="gap-2">
      <FieldLabel label={group.title} />
      <View className="flex-row flex-wrap gap-2">
        {group.values.map((value) => (
          <JobFilterTag
            key={value}
            label={value}
            active={draft.includes(value)}
            onPress={() => onToggle(value)}
          />
        ))}
      </View>
    </View>
  );
}
