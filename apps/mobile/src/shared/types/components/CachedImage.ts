import type { ImageProps } from "react-native";

/** Source accepted by the cached image gate: a bundled asset id or a URI object. */
export type MediaImageSource = number | { uri: string };

/** Props of the cached image gate: same as Image, plus its source. */
export type CachedImageProps = Omit<ImageProps, "source"> & { source: MediaImageSource };

/** Props of the URI branch that actually waits for the persistent memory. */
export type CachedUriImageProps = Omit<ImageProps, "source"> & { uri: string };
