import { expect, it } from "vitest";
import {
  asCapturedUri,
  cameraAllowed,
  cameraModeOf,
  isCameraKind,
  nextFacing,
  photoNextLabel,
  photoSource,
  showsCamera,
  shutterAction,
  shutterLabel,
} from "../src/shared/utils/capture";
import { videoInputOf, emptyAddDraft } from "../src/shared/utils/addFlow";

it("ouvre la caméra pour la vidéo et la photo seulement", testCameraKind);
it("bascule entre caméra arrière et avant", testFacing);
it("nomme le déclencheur selon le mode", testShutter);
it("n'accepte qu'une adresse de fichier capturé", testUri);
it("trouve l'image d'une photo d'exemple ou capturée", testPhotoSource);
it("déclenche photo, début ou fin de film", testShutterAction);
it("demande le micro seulement pour filmer", testAllowed);
it("montre la caméra sur la première étape sans galerie", testShowsCamera);
it("joint la vidéo filmée à la publication", testVideoSource);

function testCameraKind() {
  expect(isCameraKind("video")).toBe(true);
  expect(isCameraKind("photo")).toBe(true);
  expect(isCameraKind("poll")).toBe(false);
  expect(cameraModeOf("photo")).toBe("picture");
  expect(cameraModeOf("video")).toBe("video");
}

function testFacing() {
  expect(nextFacing("back")).toBe("front");
  expect(nextFacing("front")).toBe("back");
}

function testShutter() {
  expect(shutterLabel("photo", false)).toBe("Prendre une photo");
  expect(shutterLabel("video", false)).toBe("Filmer");
  expect(shutterLabel("video", true)).toBe("Arrêter de filmer");
  expect(photoNextLabel(0)).toBe("Suivant");
  expect(photoNextLabel(2)).toBe("Suivant (2)");
}

function testUri() {
  expect(asCapturedUri("file:///photo.jpg")).toBe("file:///photo.jpg");
  expect(asCapturedUri("coffee")).toBeNull();
}

function testVideoSource() {
  const input = videoInputOf({
    ...emptyAddDraft(),
    videoUri: "file:///clip.mp4",
    caption: "Atelier",
  });
  expect(input.source).toBe("file:///clip.mp4");
  expect(videoInputOf(emptyAddDraft()).source).toBeUndefined();
}

function testPhotoSource() {
  expect(photoSource("file:///a.jpg")).toEqual({ uri: "file:///a.jpg" });
  expect(photoSource("coffee")).not.toEqual({ uri: "coffee" });
}

function testShutterAction() {
  expect(shutterAction("photo", false)).toBe("photo");
  expect(shutterAction("video", false)).toBe("start");
  expect(shutterAction("video", true)).toBe("stop");
}

function testAllowed() {
  expect(cameraAllowed("photo", true, false)).toBe(true);
  expect(cameraAllowed("video", true, false)).toBe(false);
  expect(cameraAllowed("video", false, true)).toBe(false);
}

function testShowsCamera() {
  expect(showsCamera("video", 0, false)).toBe(true);
  expect(showsCamera("video", 0, true)).toBe(false);
  expect(showsCamera("photo", 1, false)).toBe(false);
  expect(showsCamera("poll", 0, false)).toBe(false);
}
