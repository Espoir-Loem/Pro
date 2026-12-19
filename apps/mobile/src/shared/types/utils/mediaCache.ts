/** One media file kept in the persistent cache, with its remote validators. */
export type MediaCacheEntry = {
  uri: string;
  file: string;
  size: number;
  etag: string | null;
  modifiedAt: string | null;
  lastAccess: number;
  checkedAt: number;
};

/** Persistent index of the cached files, rewritten atomically by the store. */
export type MediaCacheIndex = { version: number; entries: MediaCacheEntry[] };

/** Caps of the local memory: bytes, number of contents and entries synced at launch. */
export type MediaCacheLimits = { maxBytes: number; maxEntries: number; syncEntries: number };

/** Answer of a remote HEAD request: validators and whether the cached copy is still current. */
export type MediaHead = {
  notModified: boolean;
  etag: string | null;
  modifiedAt: string | null;
  size: number | null;
};

/** Result of one eviction pass: the kept index and the files to delete. */
export type Eviction = { index: MediaCacheIndex; removed: MediaCacheEntry[] };

/** Mutable state of one eviction pass. */
export type EvictionState = {
  bytes: number;
  kept: Set<string>;
  removed: MediaCacheEntry[];
  keep: ReadonlySet<string>;
};

/** File system and network operations the cache needs, injected so policy is testable. */
export type MediaCacheStore = {
  readIndex: () => Promise<string | null>;
  writeIndex: (json: string) => Promise<void>;
  exists: (file: string) => Promise<boolean>;
  download: (uri: string, file: string) => Promise<number>;
  remove: (file: string) => Promise<void>;
  move: (from: string, to: string) => Promise<void>;
  localUri: (file: string) => string;
  head: (uri: string, etag: string | null) => Promise<MediaHead | null>;
};

export type MediaCacheStats = { entries: number; bytes: number };

/** Runtime state of a cache instance. */
export type CacheState = {
  index: MediaCacheIndex;
  loaded: boolean;
  pending: Map<string, Promise<string | null>>;
  pinned: Map<string, number>;
  writing: Promise<void>;
  flushTimer: ReturnType<typeof setTimeout> | null;
};

/** Public surface of the persistent media cache. */
export type MediaCache = {
  load: () => Promise<void>;
  cached: (uri: string) => string | null;
  resolve: (uri: string) => Promise<string | null>;
  release: (uri: string) => void;
  syncRecent: () => Promise<void>;
  flush: () => Promise<void>;
  stats: () => MediaCacheStats;
  clear: () => Promise<void>;
};

/** Everything one cache helper needs: runtime state, storage and limits. */
export type CacheContext = { state: CacheState; store: MediaCacheStore; limits: MediaCacheLimits };

/** Any source a component may show: bundled asset id, URI, or nothing. */
export type MediaSource = number | string | null | undefined;

/** Source ready to hand to a native player or an image. */
export type ResolvedMediaSource = number | string | null;

/** Writes the resolved source back into a component. */
export type ResolvedMediaSetter = (value: ResolvedMediaSource) => void;
