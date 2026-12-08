import { expect, it } from "vitest";
import { personalAccount } from "../src/shared/utils/accounts";
import { captionLimit, checkVideoCaption, makeVideo } from "../src/shared/utils/videoPost";
import type { Account, VideoInput } from "../src/shared/types";

it("accepte une légende nettoyée", testValid);
it("refuse une légende vide ou trop longue", testInvalid);
it("construit une vidéo attribuée au compte", testMake);

function testValid() {
  expect(checkVideoCaption("  Mon atelier  ")).toEqual({ ok: true, caption: "Mon atelier" });
  expect(checkVideoCaption("a".repeat(captionLimit)).ok).toBe(true);
}

function testInvalid() {
  expect(checkVideoCaption(" ")).toMatchObject({ ok: false, reason: "empty" });
  expect(checkVideoCaption("a".repeat(captionLimit + 1))).toMatchObject({
    ok: false,
    reason: "too_long",
  });
}

function testMake() {
  const video = makeVideo(input(), account(), "v-new", "2026-12-08T10:00:00");
  expect(video).toMatchObject({ ...videoIdentity(), ...videoPlace(), ...videoCounters() });
}

function videoIdentity() {
  return { id: "v-new", caption: "Mon atelier", author: "Page test", initials: "PT" };
}

function videoPlace() {
  return { trade: "Menuiserie", city: "Brazzaville", poster: "#1F3A33", posterDeep: "#14241F" };
}

function videoCounters() {
  return { duration: "0:00", likes: "0", comments: "0" };
}

function input(): VideoInput {
  return { caption: "  Mon atelier  ", poster: "#1F3A33", posterDeep: "#14241F" };
}

function account(): Account {
  return personalAccount(accountDraft(), "a-test");
}

function accountDraft() {
  return {
    kind: "personal" as const,
    name: "Page test",
    trade: "Menuiserie",
    city: "Brazzaville",
    parentId: null,
  };
}
