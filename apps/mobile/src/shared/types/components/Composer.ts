export type Props = {
  value: string;
  notice: string;
  limit: number;
  valid: boolean;
  placeholder: string;
  onChange: (value: string) => void;
  onSend: () => void;
};
