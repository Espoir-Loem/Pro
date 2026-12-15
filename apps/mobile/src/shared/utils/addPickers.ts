import { placeholderImages } from "../data/placeholderImages";
import { pollDurations } from "./pollPost";
import type { PhotoRef, PlaceholderKey } from "../types";
import type { AddKind } from "../types/utils/addFlow";

/** Sample photos offered until a photo picker exists. */
export const photoChoices = Object.keys(placeholderImages) as PlaceholderKey[];

/** Position of the photo in the selection, from "1", or "" when not selected. */
export function photoBadge(photos: PhotoRef[], key: PlaceholderKey): string {
  const index = photos.indexOf(key);
  return index < 0 ? "" : String(index + 1);
}

/** Spoken name of a sample photo: "Photo 3". */
export function photoLabel(key: PlaceholderKey): string {
  return `Photo ${photoChoices.indexOf(key) + 1}`;
}

/** Labels of the poll durations, in the offered order. */
export const durationLabels = pollDurations.map((duration) => duration.label);

/** Label of a poll duration, or "" when it is not offered. */
export function durationLabel(days: number): string {
  return pollDurations.find((duration) => duration.days === days)?.label ?? "";
}

/** Days of a poll duration label, or null when it is not offered. */
export function durationDays(label: string): number | null {
  return pollDurations.find((duration) => duration.label === label)?.days ?? null;
}

/** Poll answers with one replaced. */
export function withPollOption(options: string[], index: number, value: string): string[] {
  return options.map((option, position) => (position === index ? value : option));
}

const captionExamples: Partial<Record<AddKind, string>> = {
  photo: "Ce que montrent les photos, avec **gras** ou _italique_.",
  document: "Ce que contient le document et à qui il sert.",
};

/** Caption placeholder matching the kind of post. */
export function captionPlaceholder(kind: AddKind | null): string {
  const example = kind === null ? undefined : captionExamples[kind];
  return example ?? "Ce que montre la vidéo, avec **gras** ou _italique_.";
}
