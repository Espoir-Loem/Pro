import { expect, it } from "vitest";
import {
  accountPosts,
  accountStats,
  assignMascot,
  assignRole,
  checkAccountInput,
  creatableOrganizations,
  initialsOf,
  organizationAccount,
  pageAccount,
  personalAccount,
} from "../src/shared/utils/accounts";
import { canPublish } from "../src/shared/utils/permissions";
import type { Account, TextPost } from "../src/shared/types";

const personal = personalAccount(draft("Espoir Loemba"), "a-personal");
const organization = organizationAccount(draft("Atelier Kongo"), "a-org");
const page = pageAccount(organization, draft("Atelier Kongo Brazzaville"), "a-page");
const pageAdmin: Account = { ...page, id: "a-admin", role: "admin" };
const pageEditor: Account = { ...page, id: "a-editor", role: "editor" };
const pageRecruiter: Account = { ...page, id: "a-recruiter", role: "recruiter" };
const pageMember: Account = { ...page, id: "a-member", role: "member" };

it("autorise la publication selon le type de compte et le rôle", testCanPublish);
it("déduit les initiales d'un nom", testInitials);
it("crée un compte personnel propriétaire", testPersonalAccount);
it("crée une organisation propriétaire de ses pages", testOrganizationAccount);
it("rattache une page à l'organisation mère", testPageAccount);
it("rattache une sous-page à l'organisation racine", testNestedPage);
it("refuse un brouillon sans nom, métier ou ville", testCheckAccountInput);
it("filtre les publications du compte actif", testAccountPosts);
it("compte les vidéos et les textes dans les statistiques", testAccountStats);
it("liste les organisations où une page peut être créée", testCreatableOrganizations);
it("attribue un rôle à une page sans toucher aux autres", testAssignRole);
it("attribue le rôle recruteur à une page", testAssignRecruiter);
it("attribue une mascotte au compte", testAssignMascot);

function testCanPublish() {
  expect(canPublish(personal)).toBe(true);
  expect(canPublish(organization)).toBe(true);
  expect(canPublish(pageEditor)).toBe(true);
  expect(canPublish(pageRecruiter)).toBe(false);
  expect(canPublish(pageMember)).toBe(false);
}

function testInitials() {
  expect(initialsOf("Atelier Kongo")).toBe("AK");
  expect(initialsOf("Espoir")).toBe("E");
  expect(initialsOf("  espoir   loemba ")).toBe("EL");
  expect(initialsOf("   ")).toBe("?");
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
  const created = pageAccount(organization, draft("Atelier Kongo Brazzaville"), "a-page");
  expect(created).toMatchObject({
    id: "a-page",
    kind: "organization",
    role: "owner",
    organizationId: "a-org",
    parentId: "a-org",
  });
}

function testNestedPage() {
  const child = pageAccount(page, draft("Atelier Kongo Pointe-Noire"), "a-child");
  expect(child).toMatchObject({ organizationId: "a-org", parentId: "a-org" });
}

function testCheckAccountInput() {
  expect(checkAccountInput(draft("Atelier Kongo")).ok).toBe(true);
  expect(checkAccountInput({ ...draft(""), name: "  " }).ok).toBe(false);
  expect(checkAccountInput({ ...draft("Atelier"), trade: "" }).ok).toBe(false);
  expect(checkAccountInput({ ...draft("Atelier"), city: "" }).ok).toBe(false);
}

function testAccountPosts() {
  const posts = [post("t1", "a-page"), post("t2", "a-org"), post("t3", "a-page")];
  expect(accountPosts(posts, "a-page").map((item) => item.id)).toEqual(["t1", "t3"]);
  expect(accountPosts(posts, "a-inconnu")).toEqual([]);
}

function testAccountStats() {
  const stats = accountStats(page, 2);
  expect(stats.map((stat) => stat.label)).toEqual(["Publications", "Abonnés", "Vues"]);
  expect(stats.map((stat) => stat.value)[0]).toBe(String(page.videoCount + 2));
}

function testCreatableOrganizations() {
  const list = [organization, pageAdmin, pageMember, personal];
  expect(creatableOrganizations(list).map((account) => account.id)).toEqual(["a-org"]);
}

function testAssignRole() {
  const updated = assignRole([organization, pageAdmin], "a-admin", "member");
  expect(roleOf(updated, "a-admin")).toBe("member");
  expect(roleOf(updated, "a-org")).toBe("owner");
  expect(roleOf([organization, pageAdmin], "a-admin")).toBe("admin");
}

function testAssignRecruiter() {
  const updated = assignRole([pageMember], "a-member", "recruiter");
  expect(roleOf(updated, "a-member")).toBe("recruiter");
  expect(canPublish(accountIn(updated, "a-member"))).toBe(false);
}

function post(id: string, accountId: string): TextPost {
  return {
    id,
    accountId,
    body: "Texte",
    publishedAt: "2026-12-08T10:00:00",
    likes: "0",
    comments: "0",
  };
}

function accountIn(list: Account[], id: string): Account {
  const found = list.find((account) => account.id === id);
  if (!found) throw new Error("Compte de test absent");
  return found;
}

function roleOf(list: Account[], id: string) {
  return list.find((account) => account.id === id)?.role;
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

function testAssignMascot() {
  const updated = assignMascot([personal], "a-personal", "panda");
  expect(updated[0]?.mascot).toBe("panda");
  expect(personal.mascot).toBeNull();
}
