import { eventWhenLabel } from "./addEventFlow";
import { durationLabel } from "./addPickers";
import { documentMeta, documentOf, photoCountLabel } from "./mediaPost";
import type { AddChoiceInput, AddDraft } from "../types/utils/addFlow";
import type {
  AttachmentEditor,
  AttachmentSummary,
  ComposerAttachment,
  ModeChoice,
  ToolChoice,
} from "../types/utils/createFlow";

/** Modes of the bar under the camera, as in TikTok. */
export function createModes(input: AddChoiceInput): ModeChoice[] {
  const locked = !input.canPublish;
  return [
    { mode: "video", title: "Vidéo", locked },
    { mode: "photo", title: "Photo", locked },
    { mode: "text", title: "Texte", locked },
  ];
}

const toolCatalog: Omit<ToolChoice, "locked">[] = [
  { kind: "photo", title: "Photo", icon: "photo" },
  { kind: "poll", title: "Sondage", icon: "chart.bar" },
  { kind: "document", title: "Document", icon: "doc.text" },
  { kind: "event", title: "Événement", icon: "calendar" },
  { kind: "offer", title: "Offre d'emploi", icon: "briefcase" },
];

/** Tools of the composer bar; the offer is shown to organizations only. */
export function composerTools(input: AddChoiceInput): ToolChoice[] {
  return toolCatalog
    .filter((tool) => tool.kind !== "offer" || input.accountKind === "organization")
    .map((tool) => ({ ...tool, locked: toolLocked(tool.kind, input) }));
}

function toolLocked(kind: ComposerAttachment, input: AddChoiceInput): boolean {
  return kind === "offer" ? !input.canPublishOffer : !input.canPublish;
}

const editorTitles: Record<AttachmentEditor, string> = {
  poll: "Créer un sondage",
  document: "Joindre un document",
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
  document: (draft) => documentSummary(draft.documentId),
  event: ({ event }) => ({ title: event.title.trim(), detail: eventDetail(event) }),
  offer: ({ offer }) => ({ title: offer.title.trim(), detail: offerDetail(offer) }),
};

function documentSummary(id: string): AttachmentSummary {
  const document = documentOf(id);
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
