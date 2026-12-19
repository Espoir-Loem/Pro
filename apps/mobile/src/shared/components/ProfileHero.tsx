import Animated from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Share, StyleSheet, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { placeholderImages } from "../data/placeholderImages";
import { colors, scrim } from "../utils/theme";
import type { ProfileHeroProps } from "../types/components/Profile";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { CachedImage } from "./CachedImage";
import { usePressFeedback } from "../hooks/usePressFeedback";

/** Profile header: cover, avatar, name, trade, city, bio and the share action. */
export function ProfileHero({ account, portfolio, roleLabel }: ProfileHeroProps) {
  return (
    <>
      <View className="h-52 overflow-hidden rounded-b-[2.5rem]" style={squircle}>
        <CachedImage
          source={placeholderImages[portfolio.cover]}
          style={StyleSheet.absoluteFill}
          accessibilityIgnoresInvertColors
        />
        <LinearGradient colors={scrim.photo} style={StyleSheet.absoluteFill} pointerEvents="none" />
      </View>
      <View className="-mt-12 items-center px-6">
        <View className="rounded-full border-4 border-canvas">
          <Avatar seed={account.name} animal={account.mascot} size={92} />
        </View>
        <NameLine account={account} />
        <Text className="mt-1 text-center text-sm font-bold tracking-[0.6px] text-accent-ink uppercase">
          {roleLabel}
        </Text>
        <TradeLine account={account} />
        <BioLine account={account} />
        <HeadlineLine headline={portfolio.headline} />
        <ShareButton account={account} roleLabel={roleLabel} />
      </View>
    </>
  );
}

function NameLine({ account }: { account: ProfileHeroProps["account"] }) {
  return (
    <View className="mt-2 flex-row items-center justify-center gap-1.5">
      <Text className="text-center text-[26px] leading-8 font-extrabold text-ink">
        {account.name}
      </Text>
      {account.verified ? (
        <AppIcon name="checkmark.seal.fill" size={20} tintColor={colors.accent} />
      ) : null}
    </View>
  );
}

function TradeLine({ account }: { account: ProfileHeroProps["account"] }) {
  return (
    <View className="mt-1 flex-row items-center justify-center gap-1.5">
      <AppIcon name="mappin" size={14} tintColor={colors.muted} />
      <Text className="text-sm text-muted">{`${account.trade} · ${account.city}`}</Text>
    </View>
  );
}

function BioLine({ account }: { account: ProfileHeroProps["account"] }) {
  if (account.bio.length === 0) return null;
  return (
    <Text className="mt-3 max-w-90 text-center text-base leading-6 text-ink">{account.bio}</Text>
  );
}

function HeadlineLine({ headline }: { headline: string }) {
  if (headline.length === 0) return null;
  return <Text className="mt-2 max-w-90 text-center text-sm leading-5 text-muted">{headline}</Text>;
}

function ShareButton({
  account,
  roleLabel,
}: {
  account: ProfileHeroProps["account"];
  roleLabel: string;
}) {
  const { onPressIn, onPressOut, style } = usePressFeedback();
  const onPress = () =>
    void Share.share({
      message: `${account.name} · ${roleLabel} · ${account.trade}, ${account.city}`,
    });
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Partager le profil"
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      hitSlop={12}
      className="mt-4 h-10 flex-row items-center justify-center gap-2 rounded-full border border-line bg-canvas px-6"
    >
      <Animated.View style={style} className="flex-row items-center gap-2">
        <AppIcon name="square.and.arrow.up" size={15} tintColor={colors.ink} />
        <Text className="text-sm font-bold text-ink">Partager</Text>
      </Animated.View>
    </Pressable>
  );
}
