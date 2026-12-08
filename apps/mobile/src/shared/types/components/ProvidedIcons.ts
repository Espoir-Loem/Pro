import type { ReactNode } from "react";

export type Props = { size?: number; color?: string };

export type ShellProps = Props & { children: ReactNode };
