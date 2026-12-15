import { Pressable, Text, View } from "react-native";
import { colors } from "../utils/theme";
import type { CreateStageProps } from "../types/components/CreatePage";
import { AddWizard } from "./AddWizard";
import { AppIcon } from "./AppIcon";
import { CreateModeBar } from "./CreateModeBar";
import { SafeStage } from "./SafeStage";

/** Steps of a mode filled in on the create page, the mode bar kept on the first step. */
export function CreateForm({ page, accountName, onClose }: CreateStageProps) {
  return (
    <SafeStage className="bg-surface">
      <FormTop onClose={onClose} />
      <View className="flex-1 px-4">
        <AddWizard flow={{ ...page.flow, kind: page.kind }} accountName={accountName} />
      </View>
      {page.flow.index === 0 ? (
        <View className="border-t border-line pt-2">
          <CreateModeBar
            choices={page.flow.choices}
            active={page.kind}
            tone="light"
            onChoose={page.chooseMode}
          />
        </View>
      ) : null}
    </SafeStage>
  );
}

function FormTop({ onClose }: { onClose: () => void }) {
  return (
    <View className="flex-row items-center justify-between px-4 pt-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Fermer"
        onPress={onClose}
        hitSlop={8}
        className="h-11 w-11 items-center justify-center"
      >
        <AppIcon name="xmark" size={20} tintColor={colors.ink} />
      </Pressable>
      <Text className="text-base font-bold text-ink">Créer</Text>
      <View className="w-11" />
    </View>
  );
}
