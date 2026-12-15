import { act } from "react";
import { expect, it, vi } from "vitest";
import { useCreatePage } from "../../src/shared/hooks/useCreatePage";
import type { AddFlowSource } from "../../src/shared/types/hooks/useAddFlow";
import { renderHook } from "./renderHook";

it("s'ouvre sur la caméra vidéo", testDefault);
it("passe à la légende après avoir filmé", testFilmed);
it("garde les photos prises puis passe à la légende", testPhotos);
it("ouvre le formulaire d'un mode sans caméra", testForm);

function source(): AddFlowSource {
  const ok = vi.fn(() => true);
  return {
    accountName: "Espoir",
    accountKind: "personal",
    canPublish: true,
    canPublishOffer: false,
    onClose: vi.fn(),
    ...{ onPublishPost: ok, onPublishEvent: ok, onPublishOffer: ok, onPublishVideo: ok },
  };
}

function testDefault() {
  const page = renderHook(() => useCreatePage(source()));
  expect(page.value.kind).toBe("video");
  expect(page.value.camera).toBe(true);
}

function testFilmed() {
  const page = renderHook(() => useCreatePage(source()));
  act(() => page.value.captureVideo("file:///clip.mp4"));
  expect(page.value.flow.index).toBe(1);
  expect(page.value.flow.draft.videoUri).toBe("file:///clip.mp4");
  expect(page.value.camera).toBe(false);
}

function testPhotos() {
  const page = renderHook(() => useCreatePage(source()));
  act(() => page.value.chooseMode("photo"));
  act(() => page.value.capturePhoto("file:///a.jpg"));
  act(() => page.value.finishPhotos());
  expect(page.value.flow.draft.photos).toEqual(["file:///a.jpg"]);
  expect(page.value.flow.index).toBe(1);
}

function testForm() {
  const page = renderHook(() => useCreatePage(source()));
  act(() => page.value.chooseMode("poll"));
  expect(page.value.camera).toBe(false);
  act(() => page.value.chooseMode("video"));
  act(() => page.value.openGallery());
  expect(page.value.camera).toBe(false);
}
