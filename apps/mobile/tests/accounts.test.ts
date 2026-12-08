import { expect, it } from "vitest";
import { accounts, textPosts } from "../src/shared/data";
import {
  accountPosts,
  accountStats,
  assignRole,
  canPublish,
  checkAccountInput,
  creatableOrganizations,
  initialsOf,
  organizationAccount,
  pageAccount,
  personalAccount,
} from "../src/shared/utils/accounts";
import type { Account } from "../src/shared/types";

it("autorise la publication selon le type de compte et le rôle", testCanPublish);
it("déduit les initiales d'un nom", testInitials);
it("crée un compte personnel propriétaire", testPersonalAccount);
it("crée une organisation propriétaire de ses pages", testOrganizationAccount);
it("rattache une page à l'organisation mère", testPageAccount);
it("refuse un brouillon sans nom, métier ou ville", testCheckAccountInput);
it("filtre les publications du compte actif", testAccountPosts);
it("compte les vidéos et les textes dans les statistiques", testAccountStats);
it("liste les organisations où une page peut être créée", testCreatableOrganizations);
it("attribue un rôle à une page sans toucher aux autres", testAssignRole);
it("attribue le rôle recruteur à une page", testAssignRecruiter);

function testAssignRole() {
  const updated = assignRole(accounts, "a-atelier-bzv", "member");
  expect(roleOf(updated, "a-atelier-bzv")).toBe("member");
  expect(roleOf(updated, "a-atelier")).toBe("owner");
  expect(roleOf(accounts, "a-atelier-bzv")).toBe("admin");
}

function testAssignRecruiter() {
  const updated = assignRole(accounts, "a-atelier-pnr", "recruiter");
  expect(roleOf(updated, "a-atelier-pnr")).toBe("recruiter");
  expect(canPublish(accountIn(updated, "a-atelier-pnr"))).toBe(false);
}

function accountIn(list: Account[], id: string): Account {
  const found = list.find((account) => account.id === id);
  if (!found) throw new Error("Compte de test absent");
  return found;
}

function roleOf(list: Account[], id: string) {
  return list.find((account) => account.id === id)?.role;
}

function testCanPublish() {
  expect(canPublish(accountOf("a-espoir"))).toBe(true);
  expect(canPublish(accountOf("a-atelier"))).toBe(true);
  expect(canPublish(accountOf("a-atelier-bzv"))).toBe(true);
  expect(canPublish(accountOf("a-atelier-recrutement"))).toBe(false);
  expect(canPublish(accountOf("a-atelier-pnr"))).toBe(false);
}

function testInitials() {
  expect(initialsOf("Atelier Kongo")).toBe("AK");
  expect(initialsOf("Espoir")).toBe("E");
  expect(initialsOf("  espoir   loemba ")).toBe("EL");
}

function testPersonalAccount() {
  const account = personalAccount(draft("Espoir Loemba"), "a-new");
  expect(account).toMatchObject(personalIdentity());
  expect(account).toMatchObject(personalDefaults());
}

function personalIdentity() {
  return { id: "a-new", kind: "personal", initials: "EL" };
}

function personalDefaults() {
  return { role: "owner", organizationId: null, parentId: null, verified: false };
}

function testOrganizationAccount() {
  const account = organizationAccount(draft("Atelier Kongo"), "a-org");
  expect(account).toMatchObject({
    id: "a-org",
    kind: "organization",
    role: "owner",
    organizationId: "a-org",
    parentId: null,
  });
}

function testPageAccount() {
  const page = pageAccount(accountOf("a-atelier"), draft("Atelier Kongo Brazzaville"), "a-page");
  expect(page).toMatchObject({
    id: "a-page",
    kind: "organization",
    role: "owner",
    organizationId: "a-atelier",
    parentId: "a-atelier",
  });
}

function testCheckAccountInput() {
  expect(checkAccountInput(draft("Atelier Kongo")).ok).toBe(true);
  expect(checkAccountInput({ ...draft(""), name: "  " }).ok).toBe(false);
  expect(checkAccountInput({ ...draft("Atelier"), trade: "" }).ok).toBe(false);
  expect(checkAccountInput({ ...draft("Atelier"), city: "" }).ok).toBe(false);
}

function testAccountPosts() {
  expect(accountPosts(textPosts, "a-espoir").every((post) => post.accountId === "a-espoir")).toBe(
    true,
  );
  expect(accountPosts(textPosts, "a-inconnu")).toEqual([]);
}

function testAccountStats() {
  const stats = accountStats(accountOf("a-espoir"), 2);
  expect(stats.map((stat) => stat.value)).toEqual(["14", "248", "3 140"]);
  expect(stats.map((stat) => stat.label)).toEqual(["Publications", "Abonnés", "Vues"]);
}

function testCreatableOrganizations() {
  const ids = creatableOrganizations(accounts).map((account) => account.id);
  expect(ids).toEqual(["a-atelier"]);
}

function accountOf(id: string): Account {
  const account = accounts.find((item) => item.id === id);
  if (!account) throw new Error("Compte absent: " + id);
  return account;
}

function draft(name: string) {
  return {
    kind: "personal" as const,
    name,
    trade: "Menuiserie",
    city: "Brazzaville",
    parentId: null,
  };
}
