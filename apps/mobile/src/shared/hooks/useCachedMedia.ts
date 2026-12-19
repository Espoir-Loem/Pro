import { useEffect, useState } from "react";
import { mediaCache } from "../utils/mediaCacheClient";
import { immediateMedia, isRemoteMedia } from "../utils/mediaCachePolicy";
import type {
  MediaSource,
  ResolvedMediaSource,
  ResolvedMediaSetter,
} from "../types/utils/mediaCache";

/** Source ready to use: local files and bundled assets immediately, remote ones after download. */
export function useCachedMedia(source: MediaSource): ResolvedMediaSource {
  const [resolved, setResolved] = useState<ResolvedMediaSource>(() => immediateMedia(source));
  useResolveMedia(source, setResolved);
  return resolved;
}

function useResolveMedia(source: MediaSource, setResolved: ResolvedMediaSetter): void {
  useEffect(() => {
    if (!isRemoteMedia(source)) {
      setResolved(immediateMedia(source));
      return;
    }
    return startResolve(source, setResolved);
  }, [source, setResolved]);
}

function startResolve(source: string, setResolved: ResolvedMediaSetter): () => void {
  let alive = true;
  setResolved(mediaCache.cached(source));
  const task = mediaCache.resolve(source).then(
    (uri) => show(uri, alive, setResolved),
    () => show(null, alive, setResolved),
  );
  return () => stopResolve(source, task, () => (alive = false));
}

function show(uri: string | null, alive: boolean, setResolved: ResolvedMediaSetter): void {
  if (alive) setResolved(uri);
}

function stopResolve(source: string, task: Promise<void>, stop: () => void): void {
  stop();
  void task.finally(() => mediaCache.release(source));
}
