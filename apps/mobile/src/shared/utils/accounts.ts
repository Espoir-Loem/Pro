import type { Account, AccountInput, AccountRole, Stat, TextPost } from "../types";

export const roleLabels: Record<AccountRole, string> = {
  owner: "Propriétaire",
  admin: "Administrateur",
  editor: "Éditeur",
  recruiter: "Recruteur",
  member: "Membre",
};

export const roleOptions: AccountRole[] = ["owner", "admin", "editor", "recruiter", "member"];

export function assignRole(accounts: Account[], accountId: string, role: AccountRole): Account[] {
  return accounts.map((account) => (account.id === accountId ? { ...account, role } : account));
}

const publishingRoles: AccountRole[] = ["owner", "admin", "editor"];

export function canPublish(account: Account): boolean {
  return account.kind === "personal" || publishingRoles.includes(account.role);
}

export function canManagePages(account: Account): boolean {
  return account.role === "owner" || account.role === "admin";
}

export function creatableOrganizations(accounts: Account[]): Account[] {
  return accounts.filter(
    (account) =>
      account.kind === "organization" && account.parentId === null && canManagePages(account),
  );
}

export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.slice(0, 2).map((word) => (word.at(0) ?? "").toUpperCase());
  return letters.join("") || "?";
}

export function accountKindLabel(account: Account): string {
  if (account.kind === "personal") return "Compte personnel";
  return account.parentId === null ? "Organisation" : "Page rattachée";
}

export type AccountCheck = { ok: true } | { ok: false; message: string };

export function checkAccountInput(input: AccountInput): AccountCheck {
  if (input.name.trim().length === 0) return { ok: false, message: "Donnez un nom au compte." };
  if (input.trade.trim().length === 0) return { ok: false, message: "Indiquez un métier." };
  if (input.city.trim().length === 0) return { ok: false, message: "Indiquez une ville." };
  return { ok: true };
}

export function personalAccount(input: AccountInput, id: string): Account {
  return baseAccount({ input, id, kind: "personal", role: "owner" });
}

export function organizationAccount(input: AccountInput, id: string): Account {
  return { ...baseAccount({ input, id, kind: "organization", role: "owner" }), organizationId: id };
}

export function pageAccount(parent: Account, input: AccountInput, id: string): Account {
  return {
    ...baseAccount({ input, id, kind: "organization", role: "owner" }),
    organizationId: parent.organizationId ?? parent.id,
    parentId: parent.parentId ?? parent.id,
  };
}

type BaseFields = {
  input: AccountInput;
  id: string;
  kind: Account["kind"];
  role: AccountRole;
};

function baseAccount({ input, id, kind, role }: BaseFields): Account {
  return {
    ...identityFields(input, id, kind),
    ...metricFields(role),
    bio: "",
    organizationId: null,
    parentId: input.parentId,
  };
}

function identityFields(input: AccountInput, id: string, kind: Account["kind"]) {
  return {
    id,
    kind,
    name: input.name.trim(),
    initials: initialsOf(input.name),
    trade: input.trade.trim(),
    city: input.city.trim(),
  };
}

function metricFields(role: AccountRole) {
  return { verified: false, role, followers: "0", views: "0", videoCount: 0 };
}

export function accountPosts(posts: TextPost[], accountId: string): TextPost[] {
  return posts.filter((post) => post.accountId === accountId);
}

export function accountStats(account: Account, textCount: number): Stat[] {
  return [
    { label: "Publications", value: String(account.videoCount + textCount) },
    { label: "Abonnés", value: account.followers },
    { label: "Vues", value: account.views },
  ];
}
