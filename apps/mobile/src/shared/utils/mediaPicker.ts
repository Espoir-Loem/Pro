import { launchImageLibraryAsync } from "expo-image-picker";
import { pickedUris } from "./capture";
import { photoLimit } from "./mediaPost";
import type { CapturedUri } from "../types";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { CameraKind } from "../types/utils/capture";
import type { ToolChoice } from "../types/utils/createFlow";

/** Opens the gallery of the phone for one video of a minute at most. */
export async function pickVideo(): Promise<CapturedUri | null> {
  const result = await launchImageLibraryAsync({ mediaTypes: ["videos"], videoMaxDuration: 60 });
  return pickedUris(result)[0] ?? null;
}

/** Opens the gallery of the phone for up to four photos, in the order picked. */
export async function pickPhotos(): Promise<CapturedUri[]> {
  const result = await launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsMultipleSelection: true,
    selectionLimit: photoLimit,
    orderedSelection: true,
    quality: 0.9,
  });
  return pickedUris(result);
}

/** Gallery of the camera: one video to film mode, up to four photos to photo mode. */
export function openGallery(flow: CreateFlow, kind: CameraKind) {
  if (kind === "video") void pickVideo().then((uri) => uri && flow.captureVideo(uri));
  else void pickPhotos().then((uris) => uris.length > 0 && flow.pickPhotos(uris));
}

/** Tool of the composer: photos come from the gallery, the rest open their editor. */
export function composerPick(flow: CreateFlow, tool: ToolChoice) {
  if (tool.locked) return;
  if (tool.kind !== "photo") return flow.openEditor(tool.kind);
  void pickPhotos().then((uris) => uris.length > 0 && flow.pickPhotos(uris));
}
