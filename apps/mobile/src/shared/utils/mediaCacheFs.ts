import * as FileSystem from "expo-file-system/legacy";
import type { FileInfo } from "expo-file-system/legacy";
import type { MediaCacheStore, MediaHead } from "../types/utils/mediaCache";

const indexName = "index.json";
const maxIndexBytes = 1024 * 1024;
const headTimeoutMs = 8000;

/** File system and HEAD requests behind the persistent media cache. */
export function createFileMediaStore(root: string): MediaCacheStore {
  return { ...fileStoreIndex(root), ...fileStoreMedia(root) };
}

function fileStoreIndex(root: string) {
  return {
    readIndex: () => readIndex(root),
    writeIndex: (json: string) => writeIndex(root, json),
  };
}

function fileStoreMedia(root: string) {
  return {
    exists: (file: string) => exists(root, file),
    download: (uri: string, file: string) => download(root, uri, file),
    remove: (file: string) => remove(root, file),
    move: (from: string, to: string) => move(root, from, to),
    localUri: (file: string) => `${root}${file}`,
    head: (uri: string, etag: string | null) => head(uri, etag),
  };
}

async function ensureRoot(root: string): Promise<void> {
  const info = await FileSystem.getInfoAsync(root);
  if (!info.exists) await FileSystem.makeDirectoryAsync(root, { intermediates: true });
}

async function readIndex(root: string): Promise<string | null> {
  const path = `${root}${indexName}`;
  const info = await FileSystem.getInfoAsync(path);
  if (!info.exists || info.isDirectory || (info.size ?? 0) > maxIndexBytes) return null;
  return FileSystem.readAsStringAsync(path);
}

async function writeIndex(root: string, json: string): Promise<void> {
  await ensureRoot(root);
  await FileSystem.writeAsStringAsync(`${root}${indexName}`, json);
}

async function exists(root: string, file: string): Promise<boolean> {
  const info = await FileSystem.getInfoAsync(`${root}${file}`);
  return info.exists && !info.isDirectory;
}

async function download(root: string, uri: string, file: string): Promise<number> {
  await ensureRoot(root);
  const result = await FileSystem.downloadAsync(uri, `${root}${file}`);
  return sizeOf(await FileSystem.getInfoAsync(result.uri));
}

async function remove(root: string, file: string): Promise<void> {
  await FileSystem.deleteAsync(`${root}${file}`, { idempotent: true });
}

async function move(root: string, from: string, to: string): Promise<void> {
  await FileSystem.moveAsync({ from: `${root}${from}`, to: `${root}${to}` });
}

function sizeOf(info: FileInfo): number {
  return info.exists && !info.isDirectory ? (info.size ?? 0) : 0;
}

async function head(uri: string, etag: string | null): Promise<MediaHead | null> {
  const response = await fetchHead(uri, etag);
  if (response === null) return null;
  if (response.status === 304) return notModified();
  if (!response.ok) return null;
  return headOf(response);
}

async function fetchHead(uri: string, etag: string | null): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), headTimeoutMs);
  const response = await requestHead(uri, etag, controller.signal).catch(() => null);
  clearTimeout(timer);
  return response;
}

function requestHead(uri: string, etag: string | null, signal: AbortSignal): Promise<Response> {
  return fetch(uri, { method: "HEAD", ...etagHeaders(etag), signal });
}

function etagHeaders(etag: string | null) {
  return etag ? { headers: { "If-None-Match": etag } } : {};
}

function notModified(): MediaHead {
  return { notModified: true, etag: null, modifiedAt: null, size: null };
}

function headOf(response: Response): MediaHead {
  return {
    notModified: false,
    etag: response.headers.get("etag"),
    modifiedAt: response.headers.get("last-modified"),
    size: contentLength(response),
  };
}

function contentLength(response: Response): number | null {
  const value = Number(response.headers.get("content-length"));
  return Number.isFinite(value) && value > 0 ? value : null;
}
