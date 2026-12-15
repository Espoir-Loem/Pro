import { expect, it, vi } from "vitest";
import { composerPost, filmedVideo, sendCreation } from "../src/shared/utils/createSend";
import { attached, initialCreate, withMode, withVideo } from "../src/shared/utils/createFlow";
import type { CreateSource } from "../src/shared/types/hooks/useCreateFlow";
import type { CreateState } from "../src/shared/types/utils/createFlow";

it("publie la vidéo filmée avec son filtre", testVideo);
it("publie un texte seul depuis l'éditeur", testText);
it("publie le texte au-dessus du sondage", testPoll);
it("crée l'événement puis publie le texte s'il y en a un", testEvent);

function source(): CreateSource {
  const ok = () => true;
  const account = { accountName: "Espoir", accountKind: "personal" as const };
  const rights = { canPublish: true, canPublishOffer: false };
  const posts = { onPublishPost: vi.fn(ok), onPublishEvent: vi.fn(ok) };
  const others = { onPublishOffer: vi.fn(ok), onPublishVideo: vi.fn(ok) };
  return { onClose: vi.fn(), ...account, ...rights, ...posts, ...others };
}

function testVideo() {
  const state = { ...withVideo(initialCreate(), "file:///clip.mp4"), filter: "mono" as const };
  expect(filmedVideo(state)).toMatchObject({ source: "file:///clip.mp4", filter: "mono" });
  expect(filmedVideo({ ...state, filter: "none" })).not.toHaveProperty("filter");
  const target = source();
  expect(sendCreation({ ...state, screen: "post" }, target)).toBe(true);
  expect(target.onPublishVideo).toHaveBeenCalledOnce();
}

function composer(patch: Partial<CreateState["draft"]>): CreateState {
  const state = withMode(initialCreate(), "text");
  return { ...state, draft: { ...state.draft, ...patch } };
}

function testText() {
  const target = source();
  expect(sendCreation(composer({ body: " Chantier fini " }), target)).toBe(true);
  expect(target.onPublishPost).toHaveBeenCalledWith({ body: "Chantier fini" });
}

function testPoll() {
  const state = composer({
    body: "Votre avis",
    poll: { question: "Bois ?", options: ["A", "B"], days: 3 },
  });
  expect(composerPost("poll", state.draft)?.body).toBe("Votre avis\n\nBois ?");
}

function testEvent() {
  const target = source();
  expect(sendCreation(attached(composer({ body: "Venez" }), "event"), target)).toBe(true);
  expect(target.onPublishEvent).toHaveBeenCalledOnce();
  expect(target.onPublishPost).toHaveBeenCalledWith({ body: "Venez" });
}
