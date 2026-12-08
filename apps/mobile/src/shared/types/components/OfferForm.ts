import type { JobContract, JobOfferInput } from "../index";

export type Props = {
  accountName: string;
  canPublish: boolean;
  onPublish: (input: JobOfferInput) => boolean;
};

export type Change = (patch: Partial<JobOfferInput>) => void;

export type FieldProps = { draft: JobOfferInput; change: Change };

export type FooterProps = Props & {
  draft: JobOfferInput;
  setDraft: (draft: JobOfferInput) => void;
  notice: string;
  setNotice: (notice: string) => void;
};

export type InputProps = {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};

export type ContractProps = { value: JobContract; onChange: (value: JobContract) => void };

export type TextFieldProps = { value: string; onChange: (value: string) => void };
