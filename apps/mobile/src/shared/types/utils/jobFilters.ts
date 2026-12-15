import type { JobOffer } from "../index";

export type JobFilterField = keyof Pick<JobOffer, "schedule" | "workplace" | "contract">;

export type JobFilterGroup = { field: JobFilterField; title: string; values: readonly string[] };

export type JobFilterLook = {
  icon: "plus" | "xmark";
  hint: string;
  frame: string;
  badge: string;
  tint: string;
};
