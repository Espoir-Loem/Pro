import type { CapturedUri } from "../index";
import type { AddKind } from "../utils/addFlow";
import type { AddFlow } from "./useAddFlow";

export type CreatePage = {
  flow: AddFlow;
  kind: AddKind;
  camera: boolean;
  chooseMode: (kind: AddKind) => void;
  openGallery: () => void;
  captureVideo: (uri: CapturedUri) => void;
  capturePhoto: (uri: CapturedUri) => void;
  finishPhotos: () => void;
};
