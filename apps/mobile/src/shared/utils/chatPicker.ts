import { getDocumentAsync } from "expo-document-picker";
import {
  launchCameraAsync,
  launchImageLibraryAsync,
  requestCameraPermissionsAsync,
} from "expo-image-picker";
import type { ImagePickerResult } from "expo-image-picker";
import { documentAttachment, mediaAttachment } from "./chatAttachment";
import type { ChatAttachment } from "../types/utils/chatAttachment";
import type { AttachChoice } from "../types/utils/conversation";

/** Up to ten photos and videos from the gallery, sent in the order picked. */
export async function pickChatMedia(): Promise<ChatAttachment[]> {
  const result = await launchImageLibraryAsync({
    mediaTypes: ["images", "videos"],
    allowsMultipleSelection: true,
    selectionLimit: 10,
    orderedSelection: true,
    quality: 0.9,
  });
  return pickedMedia(result);
}

/** A photo or a video taken on the spot with the camera. */
export async function takeChatMedia(): Promise<ChatAttachment[]> {
  const permission = await requestCameraPermissionsAsync();
  if (!permission.granted) return [];
  return pickedMedia(await launchCameraAsync({ mediaTypes: ["images", "videos"], quality: 0.9 }));
}

/** Any file of the phone: quote, invoice, plan, PDF. */
export async function pickChatDocuments(): Promise<ChatAttachment[]> {
  const result = await getDocumentAsync({ multiple: true, copyToCacheDirectory: true });
  if (result.canceled) return [];
  return result.assets.map(documentAttachment);
}

function pickedMedia(result: ImagePickerResult): ChatAttachment[] {
  if (result.canceled) return [];
  return result.assets.map(mediaAttachment);
}

/** The picker behind each choice of the paperclip. */
export function chatPicker(key: AttachChoice["key"]): () => Promise<ChatAttachment[]> {
  if (key === "document") return pickChatDocuments;
  return key === "gallery" ? pickChatMedia : takeChatMedia;
}
