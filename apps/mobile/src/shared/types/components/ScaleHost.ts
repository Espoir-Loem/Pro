import type { ReactNode } from "react";

/** Content that shrinks behind an active sheet, as the app does on iOS. */
export type ScaleHostProps = {
  scaled: boolean;
  className?: string;
  children: ReactNode;
};
