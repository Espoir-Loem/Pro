import { expect, it } from "vitest";
import { bubbleTime, chatRows, conversationPath, dayLabel } from "../src/shared/utils/conversation";
import type { ChatMessage } from "../src/shared/types";

const now = new Date("2026-12-15T12:00:00");

function message(id: string, sentAt: string): ChatMessage {
  return { id, conversationId: "c1", author: "me", body: "Bonjour", sentAt };
}

it("nomme le jour des messages", () => {
  expect(dayLabel("2026-12-15T08:00:00", now)).toBe("Aujourd'hui");
  expect(dayLabel("2026-12-14T23:00:00", now)).toBe("Hier");
  expect(dayLabel("2026-12-08T09:30:00", now)).toBe("8 décembre");
  expect(dayLabel("2025-03-02T09:30:00", now)).toBe("2 mars 2025");
});

const week = [
  message("m1", "2026-12-08T09:30:00"),
  message("m2", "2026-12-08T10:00:00"),
  message("m3", "2026-12-15T08:00:00"),
];

it("insère un intitulé à chaque changement de jour", () => {
  const keys = chatRows(week, now).map((row) => row.key);
  expect(keys).toEqual(["day-m1", "m1", "m2", "day-m3", "m3"]);
});

it("ouvre la conversation et affiche l'heure", () => {
  expect(conversationPath("c 1")).toBe("/conversation/c%201");
  expect(bubbleTime("2026-12-08T09:05:00")).toBe("09:05");
});
