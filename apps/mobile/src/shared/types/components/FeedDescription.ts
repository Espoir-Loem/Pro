export type Props = { value: string; onOpenComments: () => void };

export type ContentProps = Props & {
  expanded: boolean;
  truncated: boolean;
  setExpanded: (value: boolean) => void;
  setTruncated: (value: boolean) => void;
};

export type DescriptionTextProps = {
  expanded: boolean;
  value: string;
  setTruncated: (value: boolean) => void;
  onOpenComments: () => void;
};

export type ToggleButtonProps = { expanded: boolean; onToggle: () => void };
