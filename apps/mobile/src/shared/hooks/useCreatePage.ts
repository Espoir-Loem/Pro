import { useState } from "react";
import { showsCamera } from "../utils/capture";
import { togglePhoto } from "../utils/mediaPost";
import type { AddFlow, AddFlowSource } from "../types/hooks/useAddFlow";
import type { CreatePage } from "../types/hooks/useCreatePage";
import type { CapturedUri } from "../types";
import type { AddDraft, AddKind } from "../types/utils/addFlow";
import { useAddFlow } from "./useAddFlow";

/** Create page: camera first for video and photo, a form for every other mode. */
export function useCreatePage(source: AddFlowSource): CreatePage {
  const flow = useAddFlow(source);
  const [gallery, setGallery] = useState(false);
  const kind = flow.kind ?? "video";
  const camera = showsCamera(kind, flow.index, gallery);
  return { flow, kind, camera, ...modeActions(flow, kind, setGallery), ...captureActions(flow) };
}

function modeActions(flow: AddFlow, kind: AddKind, setGallery: (value: boolean) => void) {
  const pick = (next: AddKind, gallery: boolean) => {
    flow.choose(next);
    setGallery(gallery);
  };
  return { chooseMode: (next: AddKind) => pick(next, false), openGallery: () => pick(kind, true) };
}

function captureActions(flow: AddFlow) {
  return {
    captureVideo: (videoUri: CapturedUri) => advance(flow, "video", { videoUri }),
    capturePhoto: (uri: CapturedUri) => flow.patch({ photos: togglePhoto(flow.draft.photos, uri) }),
    finishPhotos: () => advance(flow, "photo", {}),
  };
}

/** Leaves the camera for the next step of the mode, keeping what was captured. */
function advance(flow: AddFlow, kind: AddKind, patch: Partial<AddDraft>) {
  flow.choose(kind);
  flow.patch(patch);
  flow.next();
}
