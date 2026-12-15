import type { JobContract, JobOfferInput, VideoPoster } from "../index";
import type { AddFlow } from "../hooks/useAddFlow";
import type { AddChoice, AddKind, AddProgress, AddStep, RecapItem } from "../utils/addFlow";

export type AddFlowViewProps = { flow: AddFlow; accountName: string };

export type AddChoiceListProps = {
  choices: AddChoice[];
  accountName: string;
  onChoose: (kind: AddKind) => void;
};

export type AddChoiceCardProps = {
  choice: AddChoice;
  divider: string;
  onChoose: (kind: AddKind) => void;
};

export type AddWizardProps = { flow: AddFlow & { kind: AddKind }; accountName: string };

export type AddWizardTopProps = { progress: AddProgress; onBack: () => void };

export type AddStepBodyProps = { step: AddStep; flow: AddFlow };

export type AddRecapProps = {
  items: RecapItem[];
  accountName: string;
  onEdit: (step: number) => void;
};

export type AddRecapRowProps = { item: RecapItem; onEdit: (step: number) => void };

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

export type PosterTileProps = {
  poster: VideoPoster;
  active: boolean;
  onChange: (posterId: string) => void;
};

export type AddDeadlinePickerProps = { value: string; onChange: (deadline: string) => void };

export type AddChipFieldProps<T extends string> = {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};
