import type { PollInput } from "../types";
import type { PollOptionField } from "../types/utils/pollOptionField";
import type { PollCheck, PollDuration } from "../types/utils/pollPost";

export const pollOptionMin = 2;
export const pollOptionLimit = 60;
export const pollQuestionLimit = 140;

/** Voting windows offered when publishing a poll. */
export const pollDurations: PollDuration[] = [
  { days: 1, label: "1 jour" },
  { days: 3, label: "3 jours" },
  { days: 7, label: "1 semaine" },
  { days: 14, label: "2 semaines" },
];

/** Four answer slots: the first two required, the others optional. */
export const emptyPollOptions = ["", "", "", ""];

const dayMs = 86_400_000;

function filledOptions(options: string[]): string[] {
  return options.map((option) => option.trim()).filter((option) => option.length > 0);
}

function hasDuplicate(options: string[]): boolean {
  return new Set(options.map((option) => option.toLowerCase())).size !== options.length;
}

function optionsReason(options: string[]): PollCheck | null {
  if (options.length < pollOptionMin) return { ok: false, reason: "options" };
  if (hasDuplicate(options)) return { ok: false, reason: "duplicate" };
  if (options.some((option) => option.length > pollOptionLimit)) {
    return { ok: false, reason: "too_long" };
  }
  return null;
}

/** Whether a poll can be published: a question and two to four distinct answers. */
export function checkPoll(input: PollInput): PollCheck {
  const question = input.question.trim();
  if (!question || question.length > pollQuestionLimit) return { ok: false, reason: "question" };
  const options = filledOptions(input.options);
  return optionsReason(options) ?? { ok: true, question, options };
}

/** Time left before the poll closes, in whole days rounded up. */
export function pollEndLabel(publishedAt: string, days: number, now: Date): string {
  const left = Math.ceil((new Date(publishedAt).getTime() + days * dayMs - now.getTime()) / dayMs);
  if (left <= 0) return "Sondage terminé";
  return `Se termine dans ${left} jour${left > 1 ? "s" : ""}`;
}

/** Answer fields of the poll step, the last two marked optional. */
export function pollOptionFields(options: string[]): PollOptionField[] {
  return options.map((value, index) => ({
    key: `option-${index}`,
    index,
    value,
    label: `Réponse ${index + 1}${index < pollOptionMin ? "" : " (facultative)"}`,
  }));
}
