import { expect, it, vi } from "vitest";
import type { SendCommentDraft } from "../src/shared/types/hooks/useCommentPanel";
import type { SocialState } from "../src/shared/types/hooks/useSocial";
import { sendVoiceComment } from "../src/shared/utils/sendComment";

const note = { uri: "file:///n.m4a", seconds: 4 };

function draft(accepted: boolean): SendCommentDraft {
  const social = { addVoiceComment: vi.fn(() => accepted) } as unknown as SocialState;
  return { videoId: "v1", body: "", replyTo: null, social, reset: vi.fn(), setNotice: vi.fn() };
}

it("publie la note vocale puis vide la saisie", () => {
  const sent = draft(true);
  sendVoiceComment(sent, note);
  expect(sent.social.addVoiceComment).toHaveBeenCalledWith("v1", note, null);
  expect(sent.reset).toHaveBeenCalled();
});

it("prévient quand la note est refusée", () => {
  const refused = draft(false);
  sendVoiceComment(refused, note);
  expect(refused.setNotice).toHaveBeenCalledWith("La note vocale n'a pas pu être publiée.");
});
