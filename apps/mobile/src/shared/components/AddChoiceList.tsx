import { Pressable, Text, View } from "react-native";
import { publisherLine } from "../utils/addFlow";
import { colors } from "../utils/theme";
import type { AddChoiceCardProps, AddChoiceListProps } from "../types/components/AddFlow";
import type { AddChoice, AddKind } from "../types/utils/addFlow";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

export function AddChoiceList({ choices, accountName, onChoose }: AddChoiceListProps) {
  return (
    <View className="gap-3 pt-2">
      <Text className="text-2xl font-extrabold text-ink">Que voulez-vous publier ?</Text>
      <Text className="mb-2 text-base text-muted">{publisherLine(accountName)}</Text>
      {choices.map((choice) => (
        <AddChoiceCard key={choice.kind} choice={choice} onChoose={onChoose} />
      ))}
    </View>
  );
}

function AddChoiceCard({ choice, onChoose }: AddChoiceCardProps) {
  return (
    <Pressable {...cardProps(choice, onChoose)}>
      <SquircleView
        radius={18}
        fill={colors.surface}
        stroke={colors.line}
        className="flex-row items-center gap-4 p-4"
      >
        <SquircleView
          radius={14}
          fill={colors.accentSoft}
          className="h-12 w-12 items-center justify-center"
        >
          <AppIcon name={choice.icon} size={24} tintColor={colors.accentInk} />
        </SquircleView>
        <ChoiceText choice={choice} />
        <AppIcon name="chevron.right" size={16} tintColor={colors.muted} />
      </SquircleView>
    </Pressable>
  );
}

function ChoiceText({ choice }: { choice: AddChoice }) {
  return (
    <View className="flex-1 gap-0.5">
      <Text className="text-lg font-extrabold text-ink">{choice.title}</Text>
      <Text className="text-sm text-muted">{choice.description}</Text>
      {choice.locked ? (
        <Text className="text-sm font-semibold text-warm">Votre rôle ne le permet pas.</Text>
      ) : null}
    </View>
  );
}

function cardProps(choice: AddChoice, onChoose: (kind: AddKind) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled: choice.locked },
    accessibilityLabel: `${choice.title}. ${choice.description}`,
    disabled: choice.locked,
    onPress: () => onChoose(choice.kind),
    className: choice.locked ? "opacity-50" : "",
  };
}
