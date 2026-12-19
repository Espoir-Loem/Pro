import type { ImageProps } from "react-native";

/** An image shown from the persistent memory: same props as Image, plus its URI. */
export type CachedImageProps = Omit<ImageProps, "source"> & { uri: string };
