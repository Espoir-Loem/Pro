import { act } from "react";
import { expect, it, vi } from "vitest";
import { useCreateFlow } from "../../src/shared/hooks/useCreateFlow";
import type { CreateSource } from "../../src/shared/types/hooks/useCreateFlow";
import { renderHook } from "./renderHook";

const bake = vi.hoisted(() => ({
  bakePhotos: vi.fn(async (uris: string[]) => uris.map((uri) => `${uri}#f`)),
}));
vi.mock("../../src/shared/utils/bakePhoto", () => bake);

const storage = vi.hoisted(() => ({
  getItem: vi.fn(async () => null),
  setItem: vi.fn(async () => undefined),
}));
vi.mock("@react-native-async-storage/async-storage", () => ({ default: storage }));

it("filme, applique le filtre et publie la vidéo", testVideo);
it("écrit le filtre dans les photos avant l'écran de publication", testPhotos);
it("joint un document au texte puis publie depuis l'éditeur", testComposer);
it("revient au studio après l'éditeur d'un élément", testBarEditor);
it("choisit un son depuis la page des sons", testSounds);

function source(): CreateSource {
  const ok = () => true;
  const account = { accountName: "Espoir", accountKind: "personal" as const };
  const rights = { canPublish: true, canPublishOffer: false };
  const posts = { onPublishPost: vi.fn(ok), onPublishEvent: vi.fn(ok) };
  const others = { onPublishOffer: vi.fn(ok), onPublishVideo: vi.fn(ok) };
  return { onClose: vi.fn(), ...account, ...rights, ...posts, ...others };
}

function testVideo() {
  const target = source();
  const page = renderHook(() => useCreateFlow(target));
  act(() => page.value.captureVideo("file:///clip.mp4"));
  act(() => page.value.chooseFilter("warm"));
  act(() => page.value.toPost());
  act(() => page.value.patch({ caption: "Mon atelier" }));
  act(() => page.value.publish());
  expect(target.onPublishVideo).toHaveBeenCalledWith(expect.objectContaining({ filter: "warm" }));
  expect(target.onClose).toHaveBeenCalledOnce();
}

async function testPhotos() {
  const page = renderHook(() => useCreateFlow(source()));
  act(() => page.value.chooseMode("photo"));
  act(() => page.value.pickPhotos(["file:///a.jpg"]));
  act(() => page.value.chooseFilter("mono"));
  await act(async () => page.value.toPost());
  expect(page.value.screen).toBe("post");
  expect(page.value.draft.photos).toEqual(["file:///a.jpg#f"]);
  expect(page.value.filter).toBe("none");
}

function testBarEditor() {
  const page = renderHook(() => useCreateFlow(source()));
  act(() => page.value.chooseMode("studio"));
  act(() => page.value.openEditor("poll"));
  expect(page.value.screen).toBe("poll");
  act(() => page.value.leaveEditor());
  expect(page.value.screen).toBe("studio");
  act(() => page.value.leaveStudio());
  expect(page.value.screen).toBe("camera");
}

function testSounds() {
  const page = renderHook(() => useCreateFlow(source()));
  act(() => page.value.openSounds());
  expect(page.value.screen).toBe("sounds");
  act(() => page.value.pickSound("rnb"));
  expect(page.value).toMatchObject({ screen: "camera", sound: "rnb" });
}

function testComposer() {
  const target = source();
  const page = renderHook(() => useCreateFlow(target));
  act(() => page.value.chooseMode("text"));
  act(() => page.value.attach("document"));
  act(() => page.value.patch({ body: "Mon CV" }));
  act(() => page.value.publish());
  expect(target.onPublishPost).toHaveBeenCalledWith(
    expect.objectContaining({
      body: "Mon CV",
      attachment: expect.objectContaining({ kind: "document" }),
    }),
  );
}
