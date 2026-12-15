import type { PhotoRef, PlaceholderKey, SharedDocument } from "../index";
import type { DraftEditor } from "../hooks/useCreateFlow";

export type AddFlowStepProps = { flow: DraftEditor };

export type PhotoPickerProps = {
  label: string;
  selected: PhotoRef[];
  onPress: (key: PlaceholderKey) => void;
  numbered: boolean;
};

export type PhotoTileProps = {
  photo: PlaceholderKey;
  badge: string;
  numbered: boolean;
  onPress: (key: PlaceholderKey) => void;
};

export type DocumentRowProps = {
  document: SharedDocument;
  active: boolean;
  onPress: (id: string) => void;
};
