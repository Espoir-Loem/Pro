import { requireOptionalNativeModule } from "expo";
import { useEffect, useState } from "react";
import { Dimensions } from "react-native";

type CornerRadii = { topLeft: number; topRight: number; bottomLeft: number; bottomRight: number };
type ScreenCornerRadiusModule = { getCornerRadiiSync: () => CornerRadii | null };

const screenCornerRadiusModule =
  requireOptionalNativeModule<ScreenCornerRadiusModule>("ExpoScreenCornerRadius");

function readScreenCornerRadius(): number | null {
  const radii = screenCornerRadiusModule?.getCornerRadiiSync();
  if (!radii) return null;
  return Math.max(radii.topLeft, radii.topRight, radii.bottomLeft, radii.bottomRight);
}

function refresh(setRadius: (value: number | null) => void) {
  setRadius(readScreenCornerRadius());
}

export function useScreenCornerRadius(): number | null {
  const [radius, setRadius] = useState<number | null>(() => readScreenCornerRadius());
  useEffect(() => {
    refresh(setRadius);
    const subscription = Dimensions.addEventListener("change", () => refresh(setRadius));
    return () => subscription.remove();
  }, []);
  return radius;
}
