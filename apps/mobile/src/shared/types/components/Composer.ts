import type { ReactNode } from "react";

export type Props = {
  value: string;
  notice: string;
  limit: number;
  valid: boolean;
  placeholder: string;
  onChange: (value: string) => void;
  onSend: () => void;
  leading?: ReactNode;
};

export type SendButtonProps = {
  disabled: boolean;
  onPress: () => void;
};
