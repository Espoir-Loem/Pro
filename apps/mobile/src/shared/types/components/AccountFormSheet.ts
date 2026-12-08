import type { Account, AccountInput } from "../index";

export type AccountFormMode = "personal" | "organization" | "page";

export type Props = {
  mode: AccountFormMode;
  organizations: Account[];
  onClose: () => void;
  onSubmit: (input: AccountInput, parentId: string | null) => void;
};

export type DraftState = { name: string; trade: string; city: string; parentId: string };

export type ContentProps = Props & {
  fields: DraftState;
  setFields: (next: DraftState) => void;
  error: string;
  setError: (message: string) => void;
};

export type FieldName = "name" | "trade" | "city";

export type ChipProps = {
  organization: Account;
  fields: DraftState;
  setFields: (next: DraftState) => void;
};

export type FieldProps = {
  name: FieldName;
  label: string;
  placeholder: string;
  fields: DraftState;
  setFields: (next: DraftState) => void;
};
