import type { JobOfferInput } from "../index";

export type JobFailureReason =
  "title" | "description" | "place" | "contract" | "schedule" | "workplace" | "deadline" | "salary";

export type JobCheck =
  { ok: true; title: string; description: string } | { ok: false; reason: JobFailureReason };

export type OfferFields = {
  input: JobOfferInput;
  accountId: string;
  id: string;
  publishedAt: string;
  check: Extract<JobCheck, { ok: true }>;
};
