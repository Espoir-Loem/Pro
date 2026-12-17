import { eventWhenLabel } from "./addEventFlow";
import { durationLabel } from "./addPickers";
import { documentMeta, documentOf, photoCountLabel } from "./mediaPost";
import type { AddChoiceInput, AddDraft } from "../types/utils/addFlow";
import type {
  AttachmentEditor,
  AttachmentSummary,
  ComposerAttachment,
  ModeChoice,
  StudioChoice,
  StudioKey,
  ToolChoice,
} from "../types/utils/createFlow";

/** Modes of the bar under the camera, as in TikTok: captures, then Pro studio. */
export function createModes(input: AddChoiceInput): ModeChoice[] {
  const locked = !input.canPublish;
  return [
    { mode: "video", title: "Vidéo", locked },
    { mode: "photo", title: "Photo", locked },
    { mode: "text", title: "Texte", locked },
    { mode: "studio", title: "Créer", locked: false },
  ];
}

const studioCatalog: Omit<StudioChoice, "locked" | "soon">[] = [
  { key: "video", title: "Vidéo courte", icon: "video" },
  { key: "photo", title: "Photo", icon: "photo" },
  { key: "flyer", title: "Flyer", icon: "photo.on.rectangle" },
  { key: "document", title: "PDF", icon: "doc.text" },
  { key: "poll", title: "Sondage", icon: "chart.bar" },
  { key: "event", title: "Événement", icon: "calendar" },
  { key: "offer", title: "Job", icon: "briefcase" },
  { key: "audio", title: "Audio", icon: "mic.fill" },
];

const soonKeys: StudioKey[] = ["flyer", "audio"];

/** Cards of Pro studio: the real creations, and the ones still to build marked soon. */
export function studioChoices(input: AddChoiceInput): StudioChoice[] {
  return studioCatalog.map((choice) => ({
    ...choice,
    soon: soonKeys.includes(choice.key),
    locked: studioLocked(choice.key, input),
  }));
}

function studioLocked(key: StudioKey, input: AddChoiceInput): boolean {
  return key === "offer" ? !input.canPublishOffer : !input.canPublish;
}

const toolCatalog: Omit<ToolChoice, "locked">[] = [
  { kind: "photo", title: "Photo", icon: "photo" },
  { kind: "poll", title: "Sondage", icon: "chart.bar" },
  { kind: "document", title: "Document", icon: "doc.text" },
];

/** Tools of the composer bar, joined under the text. */
export function composerTools(input: AddChoiceInput): ToolChoice[] {
  return toolCatalog.map((tool) => ({ ...tool, locked: !input.canPublish }));
}

const editorTitles: Record<AttachmentEditor, string> = {
  poll: "Créer un sondage",
  event: "Créer un événement",
  offer: "Publier une offre",
};

/** Title of a full-screen editor. */
export function editorTitle(editor: AttachmentEditor): string {
  return editorTitles[editor];
}

const summaries: Record<ComposerAttachment, (draft: AddDraft) => AttachmentSummary> = {
  photo: ({ photos }) => ({ title: photoCountLabel(photos.length), detail: "" }),
  poll: ({ poll }) => ({ title: poll.question.trim(), detail: durationLabel(poll.days) }),
  document: documentSummary,
  event: ({ event }) => ({ title: event.title.trim(), detail: eventDetail(event) }),
  offer: ({ offer }) => ({ title: offer.title.trim(), detail: offerDetail(offer) }),
};

function documentSummary(draft: AddDraft): AttachmentSummary {
  const document = documentOf(draft.documentId, draft.documents);
  return document ? { title: document.title, detail: documentMeta(document) } : emptySummary;
}

const emptySummary: AttachmentSummary = { title: "", detail: "" };

function eventDetail(event: AddDraft["event"]): string {
  return [eventWhenLabel(event), event.place.trim()].filter(Boolean).join(" · ");
}

function offerDetail(offer: AddDraft["offer"]): string {
  return [offer.city.trim(), offer.contract].filter(Boolean).join(" · ");
}

/** Title and detail of the element joined to the text, shown in the composer. */
export function attachmentSummary(kind: ComposerAttachment, draft: AddDraft): AttachmentSummary {
  return summaries[kind](draft);
}
