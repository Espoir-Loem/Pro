import { Pressable, Text, View } from "react-native";
import { studioPick } from "../utils/mediaPicker";
import { colors } from "../utils/theme";
import type { CreateStageProps, StudioCardProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";
import { SafeStage } from "./SafeStage";
import { SquircleView } from "./SquircleView";
import { StageHeader } from "./StageHeader";

/** Pro studio: the creations of the app, camera, files and editors together. */
export function StudioStage({ flow }: CreateStageProps) {
  return (
    <SafeStage className="bg-surface">
      <StageHeader title="Pro studio" icon="chevron.left" onBack={flow.leaveStudio} />
      <View className="flex-row flex-wrap gap-3 p-4">
        {flow.studio.map((choice) => (
          <StudioCard key={choice.key} choice={choice} onPick={(item) => studioPick(flow, item)} />
        ))}
      </View>
    </SafeStage>
  );
}

function StudioCard({ choice, onPick }: StudioCardProps) {
  const blocked = choice.locked || choice.soon;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${choice.title}${choice.soon ? ", bientôt" : ""}`}
      accessibilityState={{ disabled: blocked }}
      disabled={blocked}
      onPress={() => onPick(choice)}
      className={`w-[48%] ${choice.locked ? "opacity-40" : ""}`}
    >
      <SquircleView
        radius={16}
        fill={colors.surface}
        stroke={colors.line}
        className="min-h-28 items-center justify-center gap-2 p-4"
      >
        <AppIcon name={choice.icon} size={26} tintColor={colors.warm} />
        <Text numberOfLines={1} className="text-sm font-semibold text-ink">
          {choice.title}
        </Text>
        {choice.soon ? <Text className="text-xs font-semibold text-muted">Bientôt</Text> : null}
      </SquircleView>
    </Pressable>
  );
}
