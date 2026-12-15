import { act } from "react";
import { expect, it } from "vitest";
import { personalAccount } from "../../src/shared/utils/accounts";
import { useJobOffers } from "../../src/shared/hooks/useJobOffers";
import type { Account, AccountRole, JobOfferInput } from "../../src/shared/types";
import { renderHook } from "./renderHook";

it("publie une offre valide depuis une page recruteur", testPublish);
it("refuse la publication sans rôle recruteur", testPublishRefused);

function testPublish() {
  const hooks = renderHook(() => useJobOffers(page("recruiter")));
  const before = hooks.value.offers.length;
  act(() => {
    expect(hooks.value.publishOffer(draft())).toBe(true);
  });
  expect(hooks.value.offers).toHaveLength(before + 1);
  expect(hooks.value.offers[0]).toMatchObject({ accountId: "a-page", title: "Menuisier agenceur" });
}

function testPublishRefused() {
  const hooks = renderHook(() => useJobOffers(page("editor")));
  const before = hooks.value.offers.length;
  act(() => {
    expect(hooks.value.publishOffer(draft())).toBe(false);
  });
  expect(hooks.value.offers).toHaveLength(before);
  expect(hooks.value.canPublishOffer).toBe(false);
}

function page(role: AccountRole): Account {
  return {
    ...personalAccount(accountDraft(), "a-page"),
    kind: "organization",
    role,
    organizationId: "a-org",
    parentId: "a-org",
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

function draft(): JobOfferInput {
  return {
    title: "  Menuisier agenceur  ",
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
}
