import type {
  ChatAttachment,
  DocumentAttachment,
  MediaAttachment,
  MediaBox,
  PickedDocument,
  PickedMedia,
} from "../types/utils/chatAttachment";
import { formatVoiceDuration } from "./voiceNote";

/** A photo or a video picked in the gallery or taken with the camera. */
export function mediaAttachment(asset: PickedMedia): MediaAttachment {
  const kind = asset.type === "video" ? "video" : "photo";
  return { kind, uri: asset.uri, width: asset.width, height: asset.height };
}

/** Any file picked in the phone's documents. */
export function documentAttachment(file: PickedDocument): DocumentAttachment {
  return { kind: "document", uri: file.uri, name: file.name, size: file.size ?? 0 };
}

/** Line shown in the conversation list for a message without text. */
export function attachmentPreview(attachment: ChatAttachment): string {
  if (attachment.kind === "voice")
    return `Note vocale (${formatVoiceDuration(attachment.seconds)})`;
  if (attachment.kind === "document") return `Document : ${attachment.name}`;
  return attachment.kind === "photo" ? "Photo" : "Vidéo";
}

/** File size in French units. */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} Mo`;
}

/** Size of a picture in a bubble: its own ratio, within 240 by 320 points. */
export function mediaBox(width: number, height: number): MediaBox {
  if (width <= 0 || height <= 0) return { width: 240, height: 240 };
  const scale = Math.min(240 / width, 320 / height);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}
