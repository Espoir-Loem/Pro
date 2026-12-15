import { Text, View } from "react-native";
import { colors } from "../utils/theme";
import type { ExperienceListProps, ExperienceRowProps } from "../types/components/Profile";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

export function ExperienceList({ experiences }: ExperienceListProps) {
  if (experiences.length === 0) return null;
  return (
    <View className="mx-4 mt-8 gap-3">
      <Text className="text-xl font-extrabold text-ink">Parcours</Text>
      <SquircleView
        radius={18}
        fill={colors.surface}
        stroke={colors.line}
        className="overflow-hidden px-4"
      >
        <View className="-mt-px">
          {experiences.map((experience) => (
            <ExperienceRow key={experience.id} experience={experience} />
          ))}
        </View>
      </SquircleView>
    </View>
  );
}

function ExperienceRow({ experience }: ExperienceRowProps) {
  return (
    <View className="flex-row gap-3 border-t border-line py-4">
      <SquircleView
        radius={12}
        fill={colors.accentSoft}
        className="h-11 w-11 items-center justify-center"
      >
        <AppIcon name="briefcase" size={20} tintColor={colors.accentInk} />
      </SquircleView>
      <View className="flex-1 gap-0.5">
        <Text className="text-base font-extrabold text-ink">{experience.role}</Text>
        <Text className="text-base text-ink">{experience.organization}</Text>
        <Text className="text-sm text-muted">{experience.period}</Text>
      </View>
      {experience.current ? (
        <Text className="self-start overflow-hidden rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent-ink">
          En cours
        </Text>
      ) : null}
    </View>
  );
}
