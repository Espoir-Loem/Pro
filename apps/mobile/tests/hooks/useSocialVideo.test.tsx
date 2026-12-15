import { act } from "react";
import { expect, it } from "vitest";
import { videoSources } from "../../src/shared/data/videoSources";
import { useSocial } from "../../src/shared/hooks/useSocial";
import { personalAccount } from "../../src/shared/utils/accounts";
import { renderHook } from "./renderHook";

it("rend lisible dans le fil une vidéo filmée", testFilmed);

function testFilmed() {
  const hooks = renderHook(() => useSocial(personalAccount(accountInput, "a-test")));
  const input = { caption: "Chantier", poster: "#111111", posterDeep: "#000000" };
  act(() => {
    hooks.value.publishVideo({ ...input, source: "file:///clip.mp4" });
  });
  const id = hooks.value.videos[0]?.id ?? "";
  expect(videoSources[id]).toBe("file:///clip.mp4");
}

const accountInput = {
  kind: "personal" as const,
  name: "Espoir",
  trade: "Menuiserie",
  city: "Brazzaville",
  parentId: null,
};
