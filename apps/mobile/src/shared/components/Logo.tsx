import Svg, { Path } from "react-native-svg";
import type { LogoProps } from "../types/components/Logo";

const LOGO_PATH =
  "M0 0H238A126 126 0 0 1 238 252C192 252 156 232 118 202L76 168V252H0V136A48 48 0 0 1 80 100L166 168C190 186 212 194 238 194A68 68 0 0 0 238 58H0Z";
const LOGO_RATIO = 252 / 364;

/** Pro mark: the geometric P of the brand, drawn once at any size. */
export function Logo({ width = 36, color = "#B4BED1" }: LogoProps) {
  return (
    <Svg width={width} height={width * LOGO_RATIO} viewBox="0 0 364 252" accessibilityLabel="Pro">
      <Path d={LOGO_PATH} fill={color} />
    </Svg>
  );
}
