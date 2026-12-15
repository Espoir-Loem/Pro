import { expect, it } from "vitest";
import { personalAccount } from "../src/shared/utils/accounts";
import { accounts, jobOffers } from "../src/shared/data";
import { canPublishOffer } from "../src/shared/utils/permissions";
import {
  checkJobOffer,
  jobDescriptionCounter,
  jobDescriptionLimit,
  jobFailureMessage,
  makeJobOffer,
  nextOffer,
  offerPageName,
  sortOffers,
} from "../src/shared/utils/jobs";
import type { Account, AccountKind, AccountRole, JobOfferInput } from "../src/shared/types";

it("accepte une offre valide et nettoie les espaces", testValidOffer);
it("refuse un titre hors de 3 à 80 caractères", testTitle);
it("accepte les bornes du titre et de la description", testBoundaries);
it("refuse une description de moins de 20 caractères", testShortDescription);
it("refuse une description de plus de 800 caractères", testLongDescription);
it("compte les caractères d’une description trop longue", testDescriptionCounter);
it("refuse un métier, une ville ou un contrat absent", testPlaceAndContract);
it("réserve la publication d'offre au rôle recruteur d'une page", testCanPublishOffer);
it("construit une offre publiée par une page", testMakeOffer);
it("trie les offres de la plus récente à la plus ancienne", testSortOffers);
it("trie des dates avec des fuseaux différents", testSortOffsets);
it("refuse une offre si le rôle actif n'est pas recruteur", testNextOffer);
it("porte les offres de démonstration par des pages recruteur", testSeedPages);
it("valide les offres de démonstration", testSeedOffers);
it("retrouve le nom de la page d'une offre", testOfferPageName);
it("explique chaque refus d'offre", testFailureMessages);
it("refuse une offre sans date d'échéance valide", testDeadline);
it("exige une fourchette de salaire valide", testSalary);
it("exige le temps et le lieu de travail", testWorkTerms);

function testValidOffer() {
  const check = checkJobOffer(draft({ title: "  Menuisier agenceur  " }));
  expect(check).toEqual({ ok: true, title: "Menuisier agenceur", description: description() });
}

function testTitle() {
  expect(checkJobOffer(draft({ title: "ab" }))).toMatchObject({ ok: false, reason: "title" });
  expect(checkJobOffer(draft({ title: "a".repeat(81) }))).toMatchObject({
    ok: false,
    reason: "title",
  });
}

function testBoundaries() {
  expect(checkJobOffer(draft({ title: "abc" })).ok).toBe(true);
  expect(checkJobOffer(draft({ title: "a".repeat(80) })).ok).toBe(true);
  expect(checkJobOffer(draft({ description: "a".repeat(20) })).ok).toBe(true);
  expect(checkJobOffer(draft({ description: "a".repeat(800) })).ok).toBe(true);
}

function testOfferPageName() {
  expect(offerPageName([account("organization", "recruiter")], "a-test")).toBe("Page test");
  expect(offerPageName([], "a-test")).toBe("Page inconnue");
}

function testFailureMessages() {
  expect(jobFailureMessage("title")).toContain("titre");
  expect(jobFailureMessage("description")).toContain("description");
  expect(jobFailureMessage("place")).toContain("métier");
  expect(jobFailureMessage("contract")).toContain("contrat");
}

function testShortDescription() {
  expect(checkJobOffer(draft({ description: "Trop court" }))).toMatchObject({
    ok: false,
    reason: "description",
  });
}

function testLongDescription() {
  const long = "a".repeat(jobDescriptionLimit + 1);
  expect(checkJobOffer(draft({ description: long }))).toMatchObject({
    ok: false,
    reason: "description",
  });
}

function testDescriptionCounter() {
  const long = "a".repeat(jobDescriptionLimit + 1);
  expect(jobDescriptionCounter(long)).toEqual({
    length: jobDescriptionLimit + 1,
    limit: jobDescriptionLimit,
    over: true,
  });
}

function testPlaceAndContract() {
  expect(checkJobOffer(draft({ trade: "  " }))).toMatchObject({ ok: false, reason: "place" });
  expect(checkJobOffer(draft({ city: "" }))).toMatchObject({ ok: false, reason: "place" });
  const broken = { ...draft(), contract: "Freelance" } as unknown as JobOfferInput;
  expect(checkJobOffer(broken)).toMatchObject({ ok: false, reason: "contract" });
}

function testCanPublishOffer() {
  expect(canPublishOffer(account("organization", "recruiter"))).toBe(true);
  expect(canPublishOffer(account("organization", "editor"))).toBe(false);
  expect(canPublishOffer(account("organization", "owner"))).toBe(false);
  expect(canPublishOffer(account("personal", "owner"))).toBe(false);
}

function testMakeOffer() {
  const offer = makeJobOffer(draft(), "a-page", "j-new", "2026-12-08T10:00:00");
  expect(offer).toEqual(offerShape());
  expect(makeJobOffer(draft({ title: "" }), "a-page", "j-bad", "2026-12-08T10:00:00")).toBeNull();
}

function testSortOffsets() {
  const recent = makeJobOffer(draft(), "a-page", "j-a", "2026-12-08T08:30:00+01:00");
  const older = makeJobOffer(draft(), "a-page", "j-b", "2026-12-08T07:20:00Z");
  if (!recent || !older) throw new Error("Offre de test absente");
  expect(sortOffers([older, recent]).map((offer) => offer.id)).toEqual(["j-a", "j-b"]);
}

function testNextOffer() {
  const now = "2026-12-08T10:00:00";
  const recruiter = account("organization", "recruiter");
  expect(nextOffer(draft(), recruiter, "j-9", now)).toMatchObject({
    id: "j-9",
    accountId: "a-test",
  });
  expect(nextOffer(draft(), account("organization", "editor"), "j-9", now)).toBeNull();
}

function testSortOffers() {
  const older = makeJobOffer(draft(), "a-page", "j-1", "2026-12-01T10:00:00");
  const newer = makeJobOffer(draft(), "a-page", "j-2", "2026-12-08T10:00:00");
  if (!older || !newer) throw new Error("Offre de test absente");
  expect(sortOffers([older, newer]).map((offer) => offer.id)).toEqual(["j-2", "j-1"]);
}

function testSeedPages() {
  const pages = accounts.filter(canPublishOffer).map((account) => account.id);
  expect(jobOffers.every((offer) => pages.includes(offer.accountId))).toBe(true);
}

function testSeedOffers() {
  expect(jobOffers.length).toBeGreaterThan(0);
  const inputs = jobOffers.map((offer) => ({
    ...offer,
    salaryMin: String(offer.salary.min),
    salaryMax: String(offer.salary.max),
  }));
  expect(inputs.every((input) => checkJobOffer(input).ok)).toBe(true);
}

function offerShape() {
  return { ...offerIdentity(), ...offerBody() };
}

function offerIdentity() {
  return { id: "j-new", accountId: "a-page" };
}

function offerBody() {
  const { title, trade, city, contract, schedule, workplace, deadline } = baseDraft;
  return {
    ...{ title, trade, city, contract, schedule, workplace, deadline },
    description: description(),
    salary: { min: 200000, max: 300000 },
    publishedAt: "2026-12-08T10:00:00",
  };
}

function account(kind: AccountKind, role: AccountRole): Account {
  return {
    ...personalAccount(accountDraft(), "a-test"),
    kind,
    role,
    organizationId: "a-test",
    parentId: "a-test",
  };
}

function accountDraft() {
  return {
    kind: "personal" as const,
    name: "Page test",
    trade: "Menuiserie",
    city: "Brazzaville",
    parentId: null,
  };
}

const baseDraft: JobOfferInput = {
  title: "Menuisier agenceur",
  trade: "Menuiserie",
  city: "Brazzaville",
  contract: "CDI",
  schedule: "Temps plein",
  workplace: "Sur place",
  description: "Nous cherchons un menuisier pour l'agencement et la pose chez le client.",
  deadline: "2026-12-31",
  salaryMin: "200000",
  salaryMax: "300000",
};

function draft(overrides: Partial<JobOfferInput> = {}): JobOfferInput {
  return { ...baseDraft, ...overrides };
}

function description() {
  return "Nous cherchons un menuisier pour l'agencement et la pose chez le client.";
}

function testDeadline() {
  expect(checkJobOffer(draft({ deadline: "" }))).toMatchObject({ ok: false, reason: "deadline" });
  expect(checkJobOffer(draft({ deadline: "31/12/2026" }))).toMatchObject({
    ok: false,
    reason: "deadline",
  });
  expect(jobFailureMessage("deadline")).toBe("Choisissez une date d'échéance.");
}

function testSalary() {
  const failure = { ok: false, reason: "salary" };
  expect(checkJobOffer(draft({ salaryMin: "beaucoup" }))).toMatchObject(failure);
  expect(checkJobOffer(draft({ salaryMax: "" }))).toMatchObject(failure);
  expect(checkJobOffer(draft({ salaryMin: "400000" }))).toMatchObject(failure);
  expect(jobFailureMessage("salary")).toBe("Indiquez un salaire minimum et maximum, en chiffres.");
}

function testWorkTerms() {
  const schedule = draft({ schedule: "Le soir" as never });
  expect(checkJobOffer(schedule)).toMatchObject({ ok: false, reason: "schedule" });
  const workplace = draft({ workplace: "Partout" as never });
  expect(checkJobOffer(workplace)).toMatchObject({ ok: false, reason: "workplace" });
  expect(jobFailureMessage("schedule")).toBe("Choisissez le temps de travail.");
  expect(jobFailureMessage("workplace")).toBe("Choisissez le lieu de travail.");
}
