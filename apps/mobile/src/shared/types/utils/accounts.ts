import type { Account, AccountInput, AccountRole } from "../index";

export type AccountCheck = { ok: true } | { ok: false; message: string };

export type BaseFields = {
  input: AccountInput;
  id: string;
  kind: Account["kind"];
  role: AccountRole;
};
