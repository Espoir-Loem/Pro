import type {
  Account,
  JobContract,
  JobOffer,
  JobOfferInput,
  JobSchedule,
  JobWorkplace,
} from "../types";
import { parseDeadline } from "./jobDeadline";
import { salaryRange } from "./jobSalary";
import { canPublishOffer } from "./permissions";
import type { JobFailureReason, JobCheck, OfferFields } from "../types/utils/jobs";

export const jobTitleMin = 3;
export const jobTitleLimit = 80;
export const jobDescriptionMin = 20;
export const jobDescriptionLimit = 800;

const contractSet: Record<JobContract, true> = {
  CDI: true,
  CDD: true,
  Stage: true,
  Mission: true,
};

export const contracts = Object.keys(contractSet) as JobContract[];

/** Working time options of an offer. */
export const schedules: JobSchedule[] = ["Temps plein", "Temps partiel"];

/** Workplace options of an offer. */
export const workplaces: JobWorkplace[] = ["Sur place", "Hybride", "À distance"];

export function checkJobOffer(input: JobOfferInput): JobCheck {
  const title = input.title.trim();
  const description = input.description.trim();
  if (!titleValid(title)) return { ok: false, reason: "title" };
  if (!descriptionValid(description)) return { ok: false, reason: "description" };
  if (input.trade.trim().length === 0 || input.city.trim().length === 0) return placeFailure();
  const reason = termsFailure(input);
  if (reason) return { ok: false, reason };
  return { ok: true, title, description };
}

function termsFailure(input: JobOfferInput): JobFailureReason | null {
  if (!contracts.includes(input.contract)) return "contract";
  if (!schedules.includes(input.schedule)) return "schedule";
  if (!workplaces.includes(input.workplace)) return "workplace";
  if (!parseDeadline(input.deadline)) return "deadline";
  return salaryRange(input.salaryMin, input.salaryMax) ? null : "salary";
}

function titleValid(title: string) {
  return title.length >= jobTitleMin && title.length <= jobTitleLimit;
}

function descriptionValid(description: string) {
  return description.length >= jobDescriptionMin && description.length <= jobDescriptionLimit;
}

function placeFailure(): JobCheck {
  return { ok: false, reason: "place" };
}

export function jobDescriptionCounter(raw: string) {
  const length = raw.trim().length;
  return { length, limit: jobDescriptionLimit, over: length > jobDescriptionLimit };
}

export function jobFailureMessage(reason: JobFailureReason): string {
  if (reason === "title") return "Le titre doit faire de 3 à 80 caractères.";
  if (reason === "description") return "La description doit faire de 20 à 800 caractères.";
  if (reason === "contract") return "Choisissez un type de contrat.";
  if (reason === "schedule") return "Choisissez le temps de travail.";
  if (reason === "workplace") return "Choisissez le lieu de travail.";
  if (reason === "deadline") return "Choisissez une date d'échéance.";
  if (reason === "salary") return "Indiquez un salaire minimum et maximum, en chiffres.";
  return "Indiquez un métier et une ville.";
}

export function makeJobOffer(
  input: JobOfferInput,
  accountId: string,
  id: string,
  publishedAt: string,
): JobOffer | null {
  const check = checkJobOffer(input);
  if (!check.ok) return null;
  return buildOffer({ input, accountId, id, publishedAt, check });
}

function buildOffer(fields: OfferFields): JobOffer {
  return {
    ...identityFields(fields),
    ...bodyFields(fields),
    ...termsFields(fields.input),
    publishedAt: fields.publishedAt,
  };
}

function termsFields({ contract, schedule, workplace, deadline }: JobOfferInput) {
  return { contract, schedule, workplace, deadline };
}

function identityFields({ accountId, id }: OfferFields) {
  return { id, accountId };
}

function bodyFields({ input, check }: OfferFields) {
  return {
    title: check.title,
    description: check.description,
    trade: input.trade.trim(),
    city: input.city.trim(),
    salary: salaryRange(input.salaryMin, input.salaryMax) ?? { min: 0, max: 0 },
  };
}

export function sortOffers(offers: JobOffer[]): JobOffer[] {
  return [...offers].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function nextOffer(
  input: JobOfferInput,
  account: Account,
  id: string,
  publishedAt: string,
): JobOffer | null {
  if (!canPublishOffer(account)) return null;
  return makeJobOffer(input, account.id, id, publishedAt);
}

export function offerPageName(accounts: Account[], accountId: string): string {
  return accounts.find((account) => account.id === accountId)?.name ?? "Page inconnue";
}
