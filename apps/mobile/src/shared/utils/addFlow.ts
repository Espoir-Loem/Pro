import { videoPosters } from "../data";
import { sharedDocuments } from "../data/documents";
import { eventChecks, eventSteps } from "./addEventFlow";
import { postChecks, postSteps } from "./addPostFlows";
import { emptyPollOptions, pollDurations } from "./pollPost";
import { parseDeadline } from "./jobDeadline";
import { salaryRange } from "./jobSalary";
import { checkJobOffer, jobTitleLimit, jobTitleMin } from "./jobs";
import { checkTextPost } from "./textPost";
import { checkVideoCaption } from "./videoPost";
import { fullTrim } from "./videoEdit";
import type { EventInput, JobOfferInput, VideoInput } from "../types";
import type { AddDraft, AddKind, AddStep, AddStepKey, StepCheck } from "../types/utils/addFlow";

/** Steps of each publishing flow, three at most before the recap. */
export const addSteps: Record<AddKind, AddStep[]> = {
  video: [
    { key: "visual", title: "Choisissez le visuel", hint: "Il s'affiche avant la lecture." },
    { key: "caption", title: "Racontez la vidéo", hint: "Ce que l'on voit, le métier, le lieu." },
  ],
  text: [{ key: "body", title: "Écrivez votre texte", hint: "500 caractères au plus." }],
  offer: [
    { key: "role", title: "Le poste", hint: "Le titre et le salaire sont lus en premier." },
    {
      key: "place",
      title: "Lieu, contrat, échéance",
      hint: "Où, comment, et jusqu'à quand.",
    },
    { key: "description", title: "Description", hint: "Les tâches et les conditions." },
  ],
  ...postSteps,
  event: eventSteps,
};

/** Fresh draft shared by every flow. */
export function emptyAddDraft(): AddDraft {
  return {
    posterId: videoPosters[0].id,
    videoUri: "",
    videoTrim: fullTrim,
    caption: "",
    body: "",
    ...emptyAttachments(),
  };
}

function emptyAttachments() {
  return {
    offer: { ...emptyOffer },
    photos: [],
    poll: { question: "", options: [...emptyPollOptions], days: pollDurations[1]?.days ?? 3 },
    documentId: sharedDocuments[0].id,
    documents: [],
    event: { ...emptyEvent },
  };
}

const emptyEvent: EventInput = {
  title: "",
  trade: "",
  place: "",
  date: "",
  time: "",
  cover: "workspace-wood",
};

const emptyOffer: JobOfferInput = {
  title: "",
  trade: "",
  city: "",
  contract: "CDI",
  schedule: "Temps plein",
  workplace: "Sur place",
  description: "",
  deadline: "",
  salaryMin: "",
  salaryMax: "",
};

const stepChecks: Record<AddStepKey, StepCheck> = {
  visual: () => true,
  caption: (draft) => checkVideoCaption(draft.caption).ok,
  body: (draft) => checkTextPost(draft.body).ok,
  role: ({ offer }) =>
    titleReady(offer.title) &&
    offer.trade.trim().length > 0 &&
    salaryRange(offer.salaryMin, offer.salaryMax) !== null,
  place: (draft) =>
    draft.offer.city.trim().length > 0 && parseDeadline(draft.offer.deadline) !== null,
  description: (draft) => checkJobOffer(draft.offer).ok,
  ...postChecks,
  ...eventChecks,
};

function titleReady(raw: string): boolean {
  const length = raw.trim().length;
  return length >= jobTitleMin && length <= jobTitleLimit;
}

/** Whether the current step holds valid input; the recap is ready when every step is. */
export function stepReady(kind: AddKind, index: number, draft: AddDraft): boolean {
  const step = addSteps[kind][index];
  if (step === undefined) return addSteps[kind].every((item) => stepChecks[item.key](draft));
  return stepChecks[step.key](draft);
}

/** Video payload built from the draft, falling back to the first visual. */
export function videoInputOf(draft: AddDraft): VideoInput {
  const poster = videoPosters.find((item) => item.id === draft.posterId) ?? videoPosters[0];
  const base = { caption: draft.caption, poster: poster.poster, posterDeep: poster.posterDeep };
  return draft.videoUri ? { ...base, source: draft.videoUri } : base;
}

/** Trimmed length over the limit, shown under a field. */
export function addCounter(value: string, limit: number): string {
  return `${value.trim().length}/${limit}`;
}

const vowelStart = /^[aeiouyhàâéèêëîïôöûü]/i;

/** Who the post is published for, with "de" elided before a vowel. */
export function publisherLine(accountName: string): string {
  const of = vowelStart.test(accountName) ? "d'" : "de ";
  return `Publication au nom ${of}${accountName}.`;
}
