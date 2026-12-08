import { expect, it } from "vitest";
import { markAllRead, markRead, unreadCount } from "../src/shared/utils/notifications";
import type { AppNotification } from "../src/shared/types";

const seed = [notification("n1", false), notification("n2", false), notification("n3", true)];

it("compte les notifications non lues", testUnread);
it("marque une seule notification comme lue", testMarkOne);
it("marque toutes les notifications comme lues", testMarkAll);

function testUnread() {
  expect(unreadCount(seed)).toBe(2);
  expect(unreadCount([])).toBe(0);
}

function testMarkOne() {
  const updated = markRead(seed, "n1");
  expect(updated.map((item) => item.read)).toEqual([true, false, true]);
  expect(seed.map((item) => item.read)).toEqual([false, false, true]);
}

function testMarkAll() {
  expect(unreadCount(markAllRead(seed))).toBe(0);
}

function notification(id: string, read: boolean): AppNotification {
  return {
    id,
    kind: "like",
    title: "Titre",
    body: "Corps",
    createdAt: "2026-12-08T10:00:00",
    read,
  };
}
