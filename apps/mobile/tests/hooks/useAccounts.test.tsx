import { act } from "react";
import { expect, it } from "vitest";
import { useAccounts } from "../../src/shared/hooks/useAccounts";
import type { Account, AccountInput } from "../../src/shared/types";
import { renderHook } from "./renderHook";

it("change de compte actif", testSwitch);
it("crée un compte et l'active", testCreate);
it("publie un texte sur le compte actif", testPublishText);
it("publie un sondage avec ses réponses", testPublishPoll);
it("attribue un rôle à une page", testRole);

function testSwitch() {
  const hooks = renderHook(() => useAccounts());
  act(() => hooks.value.switchAccount("a-atelier"));
  expect(hooks.value.activeAccount.id).toBe("a-atelier");
}

function testCreate() {
  const hooks = renderHook(() => useAccounts());
  const before = hooks.value.accounts.length;
  act(() => {
    hooks.value.createAccount(accountInput());
  });
  expect(hooks.value.accounts).toHaveLength(before + 1);
  expect(hooks.value.activeAccount.name).toBe("Kongo Digital");
}

function testPublishText() {
  const hooks = renderHook(() => useAccounts());
  const before = hooks.value.activePosts.length;
  act(() => {
    hooks.value.publishPost({ body: "  Une annonce de test  " });
  });
  expect(hooks.value.activePosts).toHaveLength(before + 1);
  expect(hooks.value.activePosts[0]?.body).toBe("Une annonce de test");
}

function testPublishPoll() {
  const hooks = renderHook(() => useAccounts());
  const attachment = { kind: "poll" as const, options: ["Iroko", "Okoumé"], days: 3 };
  act(() => {
    expect(hooks.value.publishPost({ body: "Quel bois ?", attachment })).toBe(true);
  });
  expect(hooks.value.activePosts[0]).toMatchObject({ body: "Quel bois ?", attachment });
}

function testRole() {
  const hooks = renderHook(() => useAccounts());
  act(() => hooks.value.changeRole("a-atelier-bzv", "recruiter"));
  expect(roleOf(hooks.value.accounts, "a-atelier-bzv")).toBe("recruiter");
}

function roleOf(accounts: Account[], id: string) {
  return accounts.find((account) => account.id === id)?.role;
}

function accountInput(): AccountInput {
  return {
    kind: "organization",
    name: "Kongo Digital",
    trade: "Développement",
    city: "Kinshasa",
    parentId: null,
  };
}
