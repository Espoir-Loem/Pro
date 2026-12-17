import { useId } from "react";
import { ClipPath, Defs, G, Image, Path } from "react-native-svg";
import { svgId } from "../utils/glow";
import type { ImageProps } from "../types/components/SquircleView";

/** Photo of a squircle box, clipped to its path. */
export function SquircleImage({ image, path, size }: ImageProps) {
  const id = svgId(useId());
  return (
    <>
      <Defs>
        <ClipPath id={`${id}clip`}>
          <Path d={path} />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#${id}clip)`}>
        <Image
          href={image}
          width={size.width}
          height={size.height}
          preserveAspectRatio="xMidYMid slice"
        />
      </G>
    </>
  );
}
