import type { SymbolName } from "../components/AppIcon";
import type { ChatMessage } from "../index";

export type ChatRow =
  | { kind: "day"; key: string; label: string }
  | { kind: "message"; key: string; message: ChatMessage };

export type AttachChoice = {
  key: "document" | "gallery" | "camera";
  label: string;
  icon: SymbolName;
  tint: string;
};
