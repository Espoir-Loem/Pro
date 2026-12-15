import { expect, it } from "vitest";
import {
  attachmentPreview,
  documentAttachment,
  formatFileSize,
  mediaAttachment,
  mediaBox,
} from "../src/shared/utils/chatAttachment";

it("reconnaît une vidéo ou une photo de la galerie", () => {
  const video = mediaAttachment({ uri: "v.mp4", type: "video", width: 720, height: 1280 });
  expect(video.kind).toBe("video");
  expect(mediaAttachment({ uri: "p.jpg", width: 10, height: 10 }).kind).toBe("photo");
});

it("garde le nom et la taille d'un document", () => {
  const file = documentAttachment({ uri: "f.pdf", name: "devis.pdf", size: null });
  expect(file).toEqual({ kind: "document", uri: "f.pdf", name: "devis.pdf", size: 0 });
});

it("résume une pièce jointe dans la liste des conversations", () => {
  expect(attachmentPreview({ kind: "voice", uri: "n.m4a", seconds: 7 })).toBe("Note vocale (0:07)");
  const file = { kind: "document" as const, uri: "f", name: "devis.pdf", size: 1 };
  expect(attachmentPreview(file)).toBe("Document : devis.pdf");
  expect(attachmentPreview({ kind: "photo", uri: "p", width: 1, height: 1 })).toBe("Photo");
});

it("écrit la taille d'un fichier en français", () => {
  expect(formatFileSize(512)).toBe("512 o");
  expect(formatFileSize(20480)).toBe("20 Ko");
  expect(formatFileSize(2621440)).toBe("2,5 Mo");
});

it("loge une image dans la bulle sans la déformer", () => {
  expect(mediaBox(720, 1280)).toEqual({ width: 180, height: 320 });
  expect(mediaBox(1600, 900)).toEqual({ width: 240, height: 135 });
  expect(mediaBox(0, 0)).toEqual({ width: 240, height: 240 });
});
