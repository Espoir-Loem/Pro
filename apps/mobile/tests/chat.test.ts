import { expect, it } from "vitest";
import {
  attachmentMessages,
  checkMessage,
  clockLabel,
  makeMessage,
  messageLimit,
  messagesFor,
  updateConversation,
} from "../src/shared/utils/chat";
import type { Conversation } from "../src/shared/types";

it("accepte un message nettoyé", testValid);
it("refuse un message vide ou trop long", testInvalid);
it("construit un message envoyé par moi", testMake);
it("filtre les messages par conversation", testFilter);
it("met à jour une seule conversation", testUpdate);
it("affiche l'heure sur deux chiffres", testClock);

function testValid() {
  expect(checkMessage("  Bonjour  ")).toEqual({ ok: true, body: "Bonjour" });
  expect(checkMessage("a".repeat(messageLimit)).ok).toBe(true);
}

function testInvalid() {
  expect(checkMessage(" ")).toMatchObject({ ok: false, reason: "empty" });
  expect(checkMessage("a".repeat(messageLimit + 1))).toMatchObject({
    ok: false,
    reason: "too_long",
  });
}

function testMake() {
  expect(makeMessage("Salut", "c1", { id: "m-new", sentAt: "2026-12-08T10:00:00" })).toEqual({
    id: "m-new",
    sentAt: "2026-12-08T10:00:00",
    conversationId: "c1",
    author: "me",
    body: "Salut",
  });
}

function testFilter() {
  const list = [
    makeMessage("a", "c1", { id: "m1", sentAt: "2026-12-08T10:00:00" }),
    makeMessage("b", "c2", { id: "m2", sentAt: "2026-12-08T10:00:00" }),
    makeMessage("c", "c1", { id: "m3", sentAt: "2026-12-08T10:00:00" }),
  ];
  expect(messagesFor(list, "c1").map((message) => message.id)).toEqual(["m1", "m3"]);
}

function testUpdate() {
  const updated = updateConversation([conversation("c1", 2), conversation("c2", 3)], "c1", {
    unread: 0,
  });
  expect(updated.map((item) => item.unread)).toEqual([0, 3]);
}

function testClock() {
  expect(clockLabel(new Date(2026, 11, 8, 9, 5))).toBe("09:05");
  expect(clockLabel(new Date(2026, 11, 8, 14, 35))).toBe("14:35");
}

function conversation(id: string, unread: number): Conversation {
  return { id, name: "T", initials: "T", trade: "T", preview: "T", time: "10:00", unread };
}

it("donne un id distinct à chaque pièce jointe", () => {
  const photo = { kind: "photo" as const, uri: "p.jpg", width: 1, height: 1 };
  const sent = attachmentMessages([photo, photo], {
    conversationId: "c-1",
    ids: ["m-4"],
    sentAt: "t",
  });
  expect(sent.map((message) => message.id)).toEqual(["m-5", "m-6"]);
  expect(sent[0]).toMatchObject({ body: "", author: "me", attachment: photo });
});
