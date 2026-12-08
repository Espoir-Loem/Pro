import { expect, it } from "vitest";
import type { Video } from "../src/shared/types";
import {
  countPlus,
  feedActionPress,
  feedActions,
  initialFeedActionState,
  toggleFeedAction,
} from "../src/shared/utils/feedActions";

it("liste les actions du fil dans l'ordre", testActions);
it("remplit le cœur et le marque-page quand ils sont actifs", testActiveIcons);
it("marque seulement les actions basculées comme actives", testActiveFlags);
it("bascule seulement les actions like et save", testToggle);
it("ouvre les commentaires depuis l'action commentaire", testCommentPress);
it("partage depuis l'action partager", testSharePress);
it("bascule depuis les autres actions", testTogglePress);
it("incrémente le compteur de j'aime quand il est actif", testLikeCount);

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

function testActiveIcons() {
  const liked = feedActions(firstVideo(), { liked: true, saved: true });
  expect(liked.map((action) => action.icon)).toEqual(activeIcons);
}

function testActiveFlags() {
  const liked = feedActions(firstVideo(), { liked: true, saved: true });
  expect(liked.filter((action) => action.active).map((action) => action.key)).toEqual([
    "like",
    "save",
  ]);
}

const activeIcons = ["heart.fill", "message", "bookmark.fill", "square.and.arrow.up"];

function testToggle() {
  const liked = toggleFeedAction(initialFeedActionState, "like");
  expect(liked).toEqual({ liked: true, saved: false });
  expect(toggleFeedAction(liked, "save")).toEqual({ liked: true, saved: true });
  expect(toggleFeedAction(liked, "share")).toEqual(liked);
  expect(toggleFeedAction(liked, "like")).toEqual(initialFeedActionState);
}

function testCommentPress() {
  const onOpenComments = () => undefined;
  expect(feedActionPress("comment", onOpenComments, noop, noop)).toBe(onOpenComments);
}

function testSharePress() {
  const onShare = () => undefined;
  expect(feedActionPress("share", noop, noop, onShare)).toBe(onShare);
}

function testTogglePress() {
  const keys: string[] = [];
  const press = feedActionPress("like", noop, (key) => keys.push(key), noop);
  press();
  expect(keys).toEqual(["like"]);
}

function noop() {
  return undefined;
}

function firstVideo(): Video {
  return { ...videoFields(), likes: "214", comments: "19" };
}

function videoFields(): Omit<Video, "likes" | "comments"> {
  return { ...videoPlace(), ...videoMedia() };
}

function videoPlace() {
  return {
    id: "v-test",
    author: "Aline",
    initials: "AM",
    trade: "Développement",
    city: "Brazzaville",
  };
}

function videoMedia() {
  return {
    caption: "Une démonstration",
    duration: "0:48",
    publishedAt: "2026-12-08T10:00:00",
    poster: "#1F3A33",
    posterDeep: "#14241F",
  };
}

function testLikeCount() {
  const active = feedActions(firstVideo(), { liked: true, saved: false });
  const like = active.find((action) => action.key === "like");
  expect(like?.value).toBe("215");
  expect(countPlus("1 204", -1)).toBe("1 203");
  expect(countPlus("abc", 1)).toBe("1");
}
