import type { JobOffer } from "../index";

export type JobFilterField = keyof Pick<JobOffer, "schedule" | "workplace" | "contract">;

export type JobFilterGroup = { field: JobFilterField; title: string; values: readonly string[] };
