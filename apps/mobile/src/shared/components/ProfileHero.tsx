import { LinearGradient } from "expo-linear-gradient";
import { Image, StyleSheet, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { placeholderImages } from "../data/placeholderImages";
import { colors, scrim } from "../utils/theme";
import type { HeroDetailsProps, ProfileHeroProps } from "../types/components/Profile";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";

export function ProfileHero({ account, portfolio, roleLabel }: ProfileHeroProps) {
  return (
    <>
      <View className="h-80 overflow-hidden rounded-b-[3.5rem]" style={squircle}>
        <Image
          source={placeholderImages[portfolio.cover]}
          style={StyleSheet.absoluteFill}
          accessibilityIgnoresInvertColors
        />
        <LinearGradient colors={scrim.photo} style={StyleSheet.absoluteFill} pointerEvents="none" />
      </View>
      <View className="-mt-12 items-center gap-1 px-6">
        <View className="rounded-full border-4 border-canvas">
          <Avatar seed={account.name} animal={account.mascot} size={88} />
        </View>
        <Text className="mt-2 text-center text-[26px] leading-8 font-extrabold text-ink">
          {account.name}
        </Text>
        <Text className="text-sm font-bold tracking-[0.6px] text-accent-ink uppercase">
          {roleLabel}
        </Text>
        <HeroDetails account={account} headline={portfolio.headline} />
      </View>
    </>
  );
}

function HeroDetails({ account, headline }: HeroDetailsProps) {
  return (
    <>
      {headline ? (
        <Text className="mt-1 text-center text-base leading-6 text-ink">{headline}</Text>
      ) : null}
      <View className="mt-1 flex-row items-center gap-1.5">
        <AppIcon name="mappin" size={14} tintColor={colors.muted} />
        <Text className="text-sm text-muted">{`${account.trade} · ${account.city}`}</Text>
      </View>
    </>
  );
}
