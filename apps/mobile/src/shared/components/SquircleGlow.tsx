import { useId } from "react";
import {
  ClipPath,
  Defs,
  Ellipse,
  G,
  Image,
  Path,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";
import noise from "../../../assets/images/noise.png";
import { blobFrame, svgId } from "../utils/glow";
import type { GlowProps, SpotProps } from "../types/components/SquircleView";

/** Radial blobs in shades of the tint, then a grain texture, clipped to the squircle. */
export function SquircleGlow({ glow, path, size }: GlowProps) {
  const id = svgId(useId());
  return (
    <>
      <Defs>
        <ClipPath id={`${id}clip`}>
          <Path d={path} />
        </ClipPath>
        <Pattern id={`${id}grain`} patternUnits="userSpaceOnUse" width={128} height={128}>
          <Image href={noise} width={128} height={128} />
        </Pattern>
      </Defs>
      <G clipPath={`url(#${id}clip)`}>
        {glow.blobs.map((blob, index) => (
          <GlowSpot
            key={`${blob.color}${index}`}
            id={`${id}spot${index}`}
            blob={blob}
            size={size}
          />
        ))}
        <Rect width={size.width} height={size.height} fill={`url(#${id}grain)`} opacity={0.4} />
      </G>
    </>
  );
}

function GlowSpot({ id, blob, size }: SpotProps) {
  return (
    <>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor={blob.color} stopOpacity={0.95} />
          <Stop offset="1" stopColor={blob.color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Ellipse {...blobFrame(blob, size)} fill={`url(#${id})`} />
    </>
  );
}
