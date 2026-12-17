import { launchImageLibraryAsync } from "expo-image-picker";
import { pickedUris } from "./capture";
import { pickPdfDocuments } from "./documentPicker";
import { photoLimit } from "./mediaPost";
import type { CapturedUri } from "../types";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { CameraKind } from "../types/utils/capture";
import type {
  AttachmentEditor,
  StudioChoice,
  StudioKey,
  ToolChoice,
} from "../types/utils/createFlow";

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

/** Tool of the composer: photos from the gallery, PDFs from the file picker, the rest in their editor. */
export function composerPick(flow: CreateFlow, tool: ToolChoice) {
  if (tool.locked) return;
  if (tool.kind === "photo") return pickPhotosFor(flow);
  if (tool.kind === "document") return void pickDocument(flow);
  flow.openEditor(tool.kind);
}

/** Action of a studio card: camera, PDF picker, or the editor of an element. */
export function studioPick(flow: CreateFlow, choice: StudioChoice): void {
  if (choice.locked || choice.soon) return;
  const { key } = choice;
  if (key === "video" || key === "photo") return flow.chooseMode(key);
  if (key === "document") return void pickDocument(flow);
  if (isStudioEditor(key)) flow.openEditor(key);
}

function isStudioEditor(key: StudioKey): key is AttachmentEditor {
  return key === "poll" || key === "event" || key === "offer";
}

function pickPhotosFor(flow: CreateFlow) {
  void pickPhotos().then((uris) => uris.length > 0 && flow.pickPhotos(uris));
}

/** Joins one picked PDF to the text, replacing the previous one. */
export async function pickDocument(flow: CreateFlow): Promise<void> {
  const documents = await pickPdfDocuments(flow.draft.documents);
  const [first] = documents;
  if (first === undefined) return;
  flow.patch({ documents, documentId: first.id });
  flow.attach("document");
}
