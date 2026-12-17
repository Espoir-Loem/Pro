import { expect, it } from "vitest";
import {
  attached,
  attachmentEditor,
  composeReady,
  detached,
  editorReady,
  editorSteps,
  isEditorScreen,
  initialCreate,
  leftEditor,
  openedEditor,
  postReady,
  retaken,
  withCreateMode,
  withEditor,
  withMode,
  withPhotoTaken,
  withPhotosPicked,
  withScreen,
  withVideo,
} from "../src/shared/utils/createFlow";
import type { CreateState } from "../src/shared/types/utils/createFlow";

it("s'ouvre sur la caméra vidéo sans filtre", testInitial);
it("ouvre l'éditeur pour le texte et la caméra sinon", testMode);
it("ouvre l'éditeur de l'élément choisi dans la barre", testCreateMode);
it("passe à l'aperçu après avoir filmé, et refilme depuis l'aperçu", testVideo);
it("garde quatre photos au plus", testPhotos);
it("joint les photos de la galerie au texte sans quitter l'éditeur", testComposerPhotos);
it("joint un sondage valide puis le retire", testAttach);
it("exige un texte seul, ou une pièce jointe valide", testComposeReady);
it("publie une vidéo sans exiger de légende", testPostReady);
it("rassemble les champs d'un éditeur sur une seule page", testEditorSteps);
it("réserve l'éditeur aux éléments qui en ont un", testAttachmentEditor);
it("revient à l'écran qui a ouvert l'éditeur", testEditorReturn);

function testInitial() {
  const state = initialCreate();
  expect(state).toMatchObject({ screen: "camera", mode: "video", filter: "none" });
  expect(state.attachment).toBeNull();
}

function testMode() {
  expect(withMode(initialCreate(), "text").screen).toBe("compose");
  expect(withMode(initialCreate(), "photo")).toMatchObject({ screen: "camera", mode: "photo" });
}

function testCreateMode() {
  expect(withCreateMode(initialCreate(), "studio")).toMatchObject({ screen: "studio" });
  expect(withCreateMode(initialCreate(), "video")).toMatchObject({
    screen: "camera",
    mode: "video",
  });
  expect(withEditor(initialCreate(), "event")).toMatchObject({ screen: "event", mode: "text" });
}

function testVideo() {
  const filmed = withVideo(initialCreate(), "file:///clip.mp4");
  expect(filmed).toMatchObject({ screen: "review", draft: { videoUri: "file:///clip.mp4" } });
  expect(retaken(filmed)).toMatchObject({ screen: "camera", draft: { videoUri: "", photos: [] } });
}

function testPhotos() {
  let state = withMode(initialCreate(), "photo");
  for (const name of ["a", "b", "c", "d", "e"])
    state = withPhotoTaken(state, `file:///${name}.jpg`);
  expect(state.draft.photos).toHaveLength(4);
  expect(state.screen).toBe("camera");
  expect(withPhotosPicked(state, ["file:///x.jpg"]).screen).toBe("review");
}

function testComposerPhotos() {
  const state = withPhotosPicked(withMode(initialCreate(), "text"), ["file:///x.jpg"]);
  expect(state).toMatchObject({ screen: "compose", attachment: "photo" });
  expect(detached(state)).toMatchObject({ attachment: null, draft: { photos: [] } });
}

function testAttach() {
  const state = withScreen(withMode(initialCreate(), "text"), "poll");
  expect(editorReady("poll", state.draft)).toBe(false);
  const filled = pollFilled(state);
  expect(editorReady("poll", filled.draft)).toBe(true);
  expect(attached(filled, "poll")).toMatchObject({ screen: "compose", attachment: "poll" });
}

function pollFilled(state: CreateState): CreateState {
  const poll = { ...state.draft.poll, question: "Bois ?", options: ["Chêne", "Iroko", "", ""] };
  return { ...state, draft: { ...state.draft, poll } };
}

function testComposeReady() {
  const state = withMode(initialCreate(), "text");
  expect(composeReady(state)).toBe(false);
  expect(composeReady({ ...state, draft: { ...state.draft, body: "Chantier fini" } })).toBe(true);
  expect(composeReady(attached(pollFilled(state), "poll"))).toBe(true);
}

function testPostReady() {
  const state = withVideo(initialCreate(), "file:///clip.mp4");
  expect(postReady(state)).toBe(true);
  expect(postReady({ ...state, draft: { ...state.draft, caption: "Mon atelier" } })).toBe(true);
  expect(postReady(initialCreate())).toBe(false);
}

function testEditorSteps() {
  expect(editorSteps("poll").map((step) => step.key)).toEqual(["pollQuestion", "pollDuration"]);
  expect(editorSteps("event")).toHaveLength(3);
  expect(isEditorScreen("poll")).toBe(true);
  expect(isEditorScreen("compose")).toBe(false);
}

function testAttachmentEditor() {
  expect(attachmentEditor("poll")).toBe("poll");
  expect(attachmentEditor("document")).toBeNull();
  expect(attachmentEditor("photo")).toBeNull();
}

function testEditorReturn() {
  const fromStudio = openedEditor(withCreateMode(initialCreate(), "studio"), "event");
  expect(leftEditor(fromStudio).screen).toBe("studio");
  const fromCompose = openedEditor(withMode(initialCreate(), "text"), "poll");
  expect(leftEditor(fromCompose).screen).toBe("compose");
}
