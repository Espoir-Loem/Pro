import { expect, it, vi } from "vitest";
import { sendChatText, sendChatVoice } from "../src/shared/utils/chatSend";
import type { ChatSendDraft } from "../src/shared/types/utils/chatSend";

function draft(accepted: boolean): ChatSendDraft {
  const social = { sendMessage: vi.fn(() => accepted), sendAttachments: vi.fn() };
  return { conversationId: "c1", text: "Bonjour", social, setText: vi.fn(), setNotice: vi.fn() };
}

it("envoie le texte et vide la saisie", () => {
  const sent = draft(true);
  sendChatText(sent);
  expect(sent.social.sendMessage).toHaveBeenCalledWith("c1", "Bonjour");
  expect(sent.setText).toHaveBeenCalledWith("");
});

it("garde un texte refusé avec un avis", () => {
  const refused = draft(false);
  sendChatText(refused);
  expect(refused.setText).not.toHaveBeenCalled();
  expect(refused.setNotice).toHaveBeenCalledWith("Écrivez un message de 2000 caractères au plus.");
});

it("envoie une note vocale comme pièce jointe", () => {
  const sent = draft(true);
  sendChatVoice(sent, { uri: "n.m4a", seconds: 3 });
  const voice = { kind: "voice", uri: "n.m4a", seconds: 3 };
  expect(sent.social.sendAttachments).toHaveBeenCalledWith("c1", [voice]);
});
