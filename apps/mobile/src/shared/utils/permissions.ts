import type { Account, AccountRole } from "../types";

const publishingRoles: AccountRole[] = ["owner", "admin", "editor"];

export function canPublish(account: Account): boolean {
  return account.kind === "personal" || publishingRoles.includes(account.role);
}

export function canPublishOffer(account: Account): boolean {
  return account.kind === "organization" && account.role === "recruiter";
}

export function canManagePages(account: Account): boolean {
  return account.role === "owner" || account.role === "admin";
}
