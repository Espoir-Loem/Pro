import { SymbolView } from "expo-symbols";
import type { SymbolViewProps } from "expo-symbols";
import type { ComponentType } from "react";
import { squircle } from "../utils/squircle";
import {
  ChatActiveIcon,
  ChatIcon,
  FeedActiveIcon,
  FeedIcon,
  JobActiveIcon,
  JobIcon,
  NotificationIcon,
  SearchIcon,
} from "./ProvidedIcons";

export type SymbolName = SymbolViewProps["name"];

type Props = {
  name: SymbolName;
  size?: number;
  tintColor?: string;
};

type RenderProps = { size?: number; color?: string };

const customIcons: Partial<Record<string, ComponentType<RenderProps>>> = {
  house: FeedIcon,
  "house.fill": FeedActiveIcon,
  message: ChatIcon,
  "message.fill": ChatActiveIcon,
  briefcase: JobIcon,
  "briefcase.fill": JobActiveIcon,
  magnifyingglass: SearchIcon,
  bell: NotificationIcon,
  "bell.fill": NotificationIcon,
};

export function AppIcon({ name, size = 24, tintColor }: Props) {
  const color = tintColor ?? "currentColor";
  const CustomIcon = typeof name === "string" ? customIcons[name] : undefined;
  if (CustomIcon) return <CustomIcon size={size} color={color} />;
  return <SymbolView {...symbolProps(name, size, tintColor)} />;
}

function symbolProps(name: SymbolName, size: number, tintColor: string | undefined) {
  return { name, size, style: squircle, ...(tintColor === undefined ? {} : { tintColor }) };
}
