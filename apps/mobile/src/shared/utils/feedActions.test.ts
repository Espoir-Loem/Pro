import { expect, it } from "vitest";
import { videos } from "../data";
import { feedActionPress, feedActions } from "./feedActions";

it("liste les actions du fil dans l'ordre", testActions);
it("ouvre les commentaires depuis l'action commentaire", testCommentPress);
it("ignore les autres actions", testOtherPress);

function testActions() {
  const actions = feedActions(firstVideo());
  expect(actions.map((action) => action.key)).toEqual(["like", "comment", "save", "share"]);
  expect(actions.map((action) => action.label)).toEqual([
    "J'aime",
    "Commenter",
    "Sauvegarder",
    "Partager",
  ]);
}

function testCommentPress() {
  const onOpenComments = () => undefined;
  expect(feedActionPress("comment", onOpenComments)).toBe(onOpenComments);
}

function testOtherPress() {
  expect(feedActionPress("like", () => undefined)).toBeUndefined();
}

function firstVideo() {
  const video = videos[0];
  if (!video) throw new Error("Vidéo absente");
  return video;
}
