import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { placeholderImages } from "../data/placeholderImages";
import { scrim } from "../utils/theme";
import type { PortfolioGridProps } from "../types/components/Profile";
import type { PortfolioWork } from "../types";
import { CachedImage } from "./CachedImage";

export function PortfolioGrid({ works }: PortfolioGridProps) {
  if (works.length === 0) return null;
  return (
    <View className="mx-4 mt-8 gap-3">
      <Text className="text-xl font-extrabold text-ink">Réalisations</Text>
      <View className="flex-row flex-wrap justify-between gap-y-3">
        {works.map((work) => (
          <WorkTile key={work.id} work={work} />
        ))}
      </View>
    </View>
  );
}

function WorkTile({ work }: { work: PortfolioWork }) {
  return (
    <View
      className="aspect-[4/5] w-[48.5%] justify-end overflow-hidden rounded-[18px] p-3"
      style={squircle}
      accessibilityLabel={`${work.title}, ${work.detail}`}
    >
      <CachedImage
        source={placeholderImages[work.cover]}
        style={StyleSheet.absoluteFill}
        accessibilityIgnoresInvertColors
      />
      <LinearGradient colors={scrim.photo} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <Text className="text-base leading-5 font-extrabold text-play">{work.title}</Text>
      <Text className="text-sm text-play/80">{work.detail}</Text>
    </View>
  );
}
