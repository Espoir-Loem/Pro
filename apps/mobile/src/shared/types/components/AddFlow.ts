import type { JobContract, JobOfferInput } from "../index";
import type { DraftEditor } from "../hooks/useCreateFlow";
import type { EditorStep } from "../utils/createFlow";

export type AddStepBodyProps = { step: EditorStep; flow: DraftEditor };

export type AddTextFieldProps = {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  numeric?: boolean;
  counter?: string;
};

export type AddPosterStepProps = { value: string; onChange: (posterId: string) => void };

export type AddPlaceStepProps = {
  offer: JobOfferInput;
  onChange: (patch: Partial<JobOfferInput>) => void;
};

export type AddContractChipProps = {
  contract: JobContract;
  active: boolean;
  onPress: () => void;
};

export type AddDeadlinePickerProps = { value: string; onChange: (deadline: string) => void };

export type AddChipFieldProps<T extends string> = {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};
