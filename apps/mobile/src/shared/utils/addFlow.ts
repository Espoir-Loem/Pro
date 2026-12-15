import { videoPosters } from "../data";
import { sharedDocuments } from "../data/documents";
import { eventChecks, eventRecap, eventSteps } from "./addEventFlow";
import { postChecks, postRecaps, postSteps } from "./addPostFlows";
import { emptyPollOptions, pollDurations } from "./pollPost";
import { deadlineDate, parseDeadline } from "./jobDeadline";
import { salaryLabel, salaryRange } from "./jobSalary";
import { checkJobOffer, jobTitleLimit, jobTitleMin } from "./jobs";
import { checkTextPost } from "./textPost";
import { checkVideoCaption } from "./videoPost";
import type { EventInput, JobOfferInput, VideoInput } from "../types";
import type {
  AddChoice,
  AddChoiceInput,
  AddDraft,
  AddKind,
  AddProgress,
  AddStep,
  AddStepKey,
  ProgressSegment,
  RecapBuilder,
  RecapItem,
  StepCheck,
} from "../types/utils/addFlow";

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

const choiceCatalog: Omit<AddChoice, "locked">[] = [
  { kind: "video", title: "Vidéo", description: "Montrez votre travail en images.", icon: "video" },
  {
    kind: "photo",
    title: "Photo",
    description: "Un chantier, une pièce, une équipe.",
    icon: "photo",
  },
  {
    kind: "text",
    title: "Texte",
    description: "Partagez une actualité ou un conseil.",
    icon: "text.alignleft",
  },
  {
    kind: "poll",
    title: "Sondage",
    description: "Demandez l'avis de votre réseau.",
    icon: "chart.bar",
  },
  {
    kind: "document",
    title: "Document",
    description: "Un CV, un portfolio, une plaquette.",
    icon: "doc.text",
  },
  {
    kind: "event",
    title: "Événement",
    description: "Invitez à un rendez-vous professionnel.",
    icon: "calendar",
  },
  {
    kind: "offer",
    title: "Offre d'emploi",
    description: "Recrutez pour votre organisation.",
    icon: "briefcase",
  },
];

/** Content types the active account may post, in display order, locked when the role forbids it. */
export function addChoices(input: AddChoiceInput): AddChoice[] {
  return choiceCatalog
    .filter((choice) => choice.kind !== "offer" || input.accountKind === "organization")
    .map((choice) => ({ ...choice, locked: choiceLocked(choice.kind, input) }));
}

function choiceLocked(kind: AddKind, input: AddChoiceInput): boolean {
  return kind === "offer" ? !input.canPublishOffer : !input.canPublish;
}

/** Fresh draft shared by every flow. */
export function emptyAddDraft(): AddDraft {
  return { posterId: videoPosters[0].id, caption: "", body: "", ...emptyAttachments() };
}

function emptyAttachments() {
  return {
    offer: { ...emptyOffer },
    photos: [],
    poll: { question: "", options: [...emptyPollOptions], days: pollDurations[1]?.days ?? 3 },
    documentId: sharedDocuments[0].id,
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

/** Whether the index points past the last step, on the recap. */
export function isAddRecap(kind: AddKind, index: number): boolean {
  return index >= addSteps[kind].length;
}

/** Label and filled segments of the progress bar. */
export function addProgress(kind: AddKind, index: number): AddProgress {
  const total = addSteps[kind].length;
  if (isAddRecap(kind, index)) return { label: "Récapitulatif", filled: total, total };
  return { label: `Étape ${index + 1} sur ${total}`, filled: index + 1, total };
}

/** Next index, stopping on the recap. */
export function nextAddStep(kind: AddKind, index: number): number {
  return Math.min(index + 1, addSteps[kind].length);
}

/** Previous index, or null to return to the content list. */
export function previousAddStep(index: number): number | null {
  return index === 0 ? null : index - 1;
}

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

function salaryText(offer: JobOfferInput): string {
  return salaryLabel(salaryRange(offer.salaryMin, offer.salaryMax));
}

function roleRecap(offer: JobOfferInput): RecapItem[] {
  return [
    { label: "Poste", value: offer.title.trim(), step: 0 },
    { label: "Métier", value: offer.trade.trim(), step: 0 },
    { label: "Salaire", value: salaryText(offer), step: 0 },
  ];
}

function placeRecap(offer: JobOfferInput): RecapItem[] {
  return [
    { label: "Ville", value: offer.city.trim(), step: 1 },
    { label: "Contrat", value: offer.contract, step: 1 },
    { label: "Temps de travail", value: offer.schedule, step: 1 },
    { label: "Lieu de travail", value: offer.workplace, step: 1 },
    { label: "Échéance", value: deadlineDate(offer.deadline), step: 1 },
  ];
}

function descriptionRecap(offer: JobOfferInput): RecapItem {
  return { label: "Description", value: offer.description.trim(), step: 2 };
}

const recapBuilders: Record<AddKind, RecapBuilder> = {
  video: (draft) => [
    { label: "Visuel", value: draft.posterId, step: 0 },
    { label: "Légende", value: draft.caption.trim(), step: 1 },
  ],
  text: (draft) => [{ label: "Texte", value: draft.body.trim(), step: 0 }],
  offer: ({ offer }) => [...roleRecap(offer), ...placeRecap(offer), descriptionRecap(offer)],
  ...postRecaps,
  event: eventRecap,
};

/** Lines of the recap, each pointing to the step that edits it. */
export function recapItems(kind: AddKind, draft: AddDraft): RecapItem[] {
  return recapBuilders[kind](draft);
}

/** Video payload built from the draft, falling back to the first visual. */
export function videoInputOf(draft: AddDraft): VideoInput {
  const poster = videoPosters.find((item) => item.id === draft.posterId) ?? videoPosters[0];
  return { caption: draft.caption, poster: poster.poster, posterDeep: poster.posterDeep };
}

/** Segments of the progress bar, filled up to the current step. */
export function progressSegments(progress: AddProgress): ProgressSegment[] {
  return Array.from({ length: progress.total }, (_, index) => ({
    key: `segment-${index}`,
    filled: index < progress.filled,
  }));
}

/** Step at the index, or null on the recap. */
export function addStepAt(kind: AddKind, index: number): AddStep | null {
  return addSteps[kind][index] ?? null;
}

/** Trimmed length over the limit, shown under a field. */
export function addCounter(value: string, limit: number): string {
  return `${value.trim().length}/${limit}`;
}

/** Label of the primary action: continue through the steps, publish on the recap. */
export function addActionLabel(kind: AddKind, index: number): string {
  return isAddRecap(kind, index) ? "Publier" : "Continuer";
}

const vowelStart = /^[aeiouyhàâéèêëîïôöûü]/i;

/** Who the post is published for, with "de" elided before a vowel. */
export function publisherLine(accountName: string): string {
  const of = vowelStart.test(accountName) ? "d'" : "de ";
  return `Publication au nom ${of}${accountName}.`;
}

/** Hairline under every content type but the last. */
export function choiceDivider(index: number, count: number): string {
  return index < count - 1 ? "border-b border-line" : "";
}
