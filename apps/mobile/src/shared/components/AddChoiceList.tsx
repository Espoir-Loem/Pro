import { Pressable, Text, View } from "react-native";
import { choiceDivider, publisherLine } from "../utils/addFlow";
import { colors } from "../utils/theme";
import type { AddChoiceCardProps, AddChoiceListProps } from "../types/components/AddFlow";
import type { AddChoice, AddKind } from "../types/utils/addFlow";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

export function AddChoiceList({ choices, accountName, onChoose }: AddChoiceListProps) {
  return (
    <View className="pt-2">
      <Text className="text-2xl font-extrabold text-ink">Que voulez-vous publier ?</Text>
      <Text className="mt-1 mb-3 text-base text-muted">{publisherLine(accountName)}</Text>
      {choices.map((choice, index) => (
        <AddChoiceRow
          key={choice.kind}
          choice={choice}
          divider={choiceDivider(index, choices.length)}
          onChoose={onChoose}
        />
      ))}
    </View>
  );
}

function AddChoiceRow({ choice, divider, onChoose }: AddChoiceCardProps) {
  return (
    <Pressable {...rowProps(choice, onChoose)}>
      <SquircleView
        radius={12}
        fill={colors.accentSoft}
        className="h-10 w-10 items-center justify-center"
      >
        <AppIcon name={choice.icon} size={20} tintColor={colors.accentInk} />
      </SquircleView>
      <View className={`flex-1 flex-row items-center gap-3 py-3.5 ${divider}`}>
        <ChoiceText choice={choice} />
        <AppIcon name="chevron.right" size={14} tintColor={colors.muted} />
      </View>
    </Pressable>
  );
}

function ChoiceText({ choice }: { choice: AddChoice }) {
  return (
    <View className="flex-1 gap-0.5">
      <Text className="text-base font-bold text-ink">{choice.title}</Text>
      <Text className="text-sm text-muted">{choice.description}</Text>
      {choice.locked ? (
        <Text className="text-sm font-semibold text-warm">Votre rôle ne le permet pas.</Text>
      ) : null}
    </View>
  );
}

function rowProps(choice: AddChoice, onChoose: (kind: AddKind) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled: choice.locked },
    accessibilityLabel: `${choice.title}. ${choice.description}`,
    disabled: choice.locked,
    onPress: () => onChoose(choice.kind),
    className: `flex-row items-center gap-3.5 ${choice.locked ? "opacity-50" : ""}`,
  };
}
