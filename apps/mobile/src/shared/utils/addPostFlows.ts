import { documentMeta, documentOf, photoCountLabel } from "./mediaPost";
import { durationLabel } from "./addPickers";
import { checkPoll, pollDurations } from "./pollPost";
import type { PostInput } from "../types";
import type {
  AddDraft,
  AddStep,
  RecapBuilder,
  StepCheck,
  PostKind,
  PostStepKey,
} from "../types/utils/addFlow";

/** Steps of the photo, poll and document flows. */
export const postSteps: Record<PostKind, AddStep[]> = {
  photo: [
    { key: "photos", title: "Choisissez les photos", hint: "Quatre au plus, dans l'ordre choisi." },
    { key: "caption", title: "Racontez les photos", hint: "Le chantier, le métier, le lieu." },
  ],
  poll: [
    {
      key: "pollQuestion",
      title: "Posez la question",
      hint: "Deux réponses au moins, quatre au plus.",
    },
    { key: "pollDuration", title: "Durée du sondage", hint: "Les votes ferment ensuite." },
  ],
  document: [
    { key: "document", title: "Choisissez le document", hint: "Il s'ouvre depuis la publication." },
    { key: "caption", title: "Présentez le document", hint: "Ce qu'il contient, à qui il sert." },
  ],
};

/** Checks of the photo, poll and document steps. */
export const postChecks: Record<PostStepKey, StepCheck> = {
  photos: (draft) => draft.photos.length > 0,
  pollQuestion: (draft) => checkPoll(draft.poll).ok,
  pollDuration: (draft) => pollDurations.some((duration) => duration.days === draft.poll.days),
  document: (draft) => documentOf(draft.documentId) !== null,
};

function pollRecap({ poll }: AddDraft) {
  const check = checkPoll(poll);
  const options = check.ok ? check.options.join(" / ") : "";
  return [
    { label: "Question", value: poll.question.trim(), step: 0 },
    { label: "Réponses", value: options, step: 0 },
    { label: "Durée", value: durationLabel(poll.days), step: 1 },
  ];
}

function documentRecap(draft: AddDraft) {
  const document = documentOf(draft.documentId);
  const value = document ? `${document.title} (${documentMeta(document)})` : "";
  return [
    { label: "Document", value, step: 0 },
    { label: "Légende", value: draft.caption.trim(), step: 1 },
  ];
}

/** Recap lines of the photo, poll and document flows. */
export const postRecaps: Record<PostKind, RecapBuilder> = {
  photo: (draft) => [
    { label: "Photos", value: photoCountLabel(draft.photos.length), step: 0 },
    { label: "Légende", value: draft.caption.trim(), step: 1 },
  ],
  poll: pollRecap,
  document: documentRecap,
};

function pollInputOf({ poll }: AddDraft): PostInput | null {
  const check = checkPoll(poll);
  if (!check.ok) return null;
  return {
    body: check.question,
    attachment: { kind: "poll", options: check.options, days: poll.days },
  };
}

function documentInputOf(draft: AddDraft): PostInput | null {
  const document = documentOf(draft.documentId);
  return document ? { body: draft.caption, attachment: { kind: "document", document } } : null;
}

/** Post payload of the photo, poll and document flows, or null when the draft is incomplete. */
export const postInputs: Record<PostKind, (draft: AddDraft) => PostInput | null> = {
  photo: (draft) => ({ body: draft.caption, attachment: { kind: "photo", photos: draft.photos } }),
  poll: pollInputOf,
  document: documentInputOf,
};
