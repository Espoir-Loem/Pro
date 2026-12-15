import { Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { colors } from "../utils/theme";
import type { ExperienceListProps, ExperienceRowProps } from "../types/components/Profile";
import { AppIcon } from "./AppIcon";

export function ExperienceList({ experiences }: ExperienceListProps) {
  if (experiences.length === 0) return null;
  return (
    <View className="mx-4 mt-8 gap-3">
      <Text className="text-xl font-extrabold text-ink">Parcours</Text>
      <View
        className="overflow-hidden rounded-[18px] border border-line bg-surface px-4"
        style={squircle}
      >
        <View className="-mt-px">
          {experiences.map((experience) => (
            <ExperienceRow key={experience.id} experience={experience} />
          ))}
        </View>
      </View>
    </View>
  );
}

function ExperienceRow({ experience }: ExperienceRowProps) {
  return (
    <View className="flex-row gap-3 border-t border-line py-4">
      <View
        className="h-11 w-11 items-center justify-center rounded-[12px] bg-accent-soft"
        style={squircle}
      >
        <AppIcon name="briefcase" size={20} tintColor={colors.accentInk} />
      </View>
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
