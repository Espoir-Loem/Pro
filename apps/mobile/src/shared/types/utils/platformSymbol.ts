import type { SymbolViewProps } from "expo-symbols";

export type SymbolName = SymbolViewProps["name"];

export type PlatformName = Exclude<SymbolName, string>;

export type AndroidSymbol = NonNullable<PlatformName["android"]>;
