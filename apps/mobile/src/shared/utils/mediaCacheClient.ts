import * as FileSystem from "expo-file-system/legacy";
import { createMediaCache } from "./mediaCache";
import { createFileMediaStore } from "./mediaCacheFs";
import type { MediaCache, MediaCacheLimits } from "../types/utils/mediaCache";

const megabyte = 1024 * 1024;
const limits: MediaCacheLimits = { maxBytes: 512 * megabyte, maxEntries: 400, syncEntries: 10 };
const documents = FileSystem.documentDirectory;

/** One persistent memory for every media of the app, in the documents directory. */
export const mediaCache: MediaCache =
  documents === null
    ? passthroughCache()
    : createMediaCache(createFileMediaStore(`${documents}media-cache/`), limits);

/** Loads the index once, then refreshes the most recent remote copies in the background. */
export async function startMediaCache(): Promise<void> {
  await mediaCache.load();
  await mediaCache.syncRecent();
}

function passthroughCache(): MediaCache {
  return { ...passthroughCore(), ...passthroughSync() };
}

function passthroughCore() {
  return {
    load: async () => undefined,
    cached: () => null,
    resolve: async (uri: string) => uri,
    release: () => undefined,
  };
}

function passthroughSync() {
  return {
    syncRecent: async () => undefined,
    flush: async () => undefined,
    stats: () => ({ entries: 0, bytes: 0 }),
    clear: async () => undefined,
  };
}
