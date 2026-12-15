import { expect, it } from "vitest";
import { checkPoll, pollEndLabel, pollOptionFields } from "../src/shared/utils/pollPost";

it("garde de deux à quatre réponses remplies", testCheck);
it("refuse une question vide ou des réponses en double", testRefused);
it("annonce la fin du sondage", testEnd);
it("numérote les champs de réponse", testFields);

function testCheck() {
  const check = checkPoll({
    question: " Bois préféré ? ",
    options: ["Iroko", " Okoumé ", "", ""],
    days: 3,
  });
  expect(check).toEqual({ ok: true, question: "Bois préféré ?", options: ["Iroko", "Okoumé"] });
}

function testRefused() {
  const options = ["Iroko", "Okoumé"];
  expect(checkPoll({ question: " ", options, days: 3 })).toMatchObject({ reason: "question" });
  expect(checkPoll({ question: "Q ?", options: ["Iroko", ""], days: 3 })).toMatchObject({
    reason: "options",
  });
  expect(checkPoll({ question: "Q ?", options: ["Iroko", "iroko "], days: 3 })).toMatchObject({
    reason: "duplicate",
  });
}

function testEnd() {
  const now = new Date("2026-12-15T10:00:00");
  expect(pollEndLabel("2026-12-15T08:00:00", 3, now)).toBe("Se termine dans 3 jours");
  expect(pollEndLabel("2026-12-12T12:00:00", 3, now)).toBe("Se termine dans 1 jour");
  expect(pollEndLabel("2026-12-01T08:00:00", 7, now)).toBe("Sondage terminé");
}

function testFields() {
  expect(pollOptionFields(["a", "b", "", ""]).map((field) => field.label)).toEqual([
    "Réponse 1",
    "Réponse 2",
    "Réponse 3 (facultative)",
    "Réponse 4 (facultative)",
  ]);
}
