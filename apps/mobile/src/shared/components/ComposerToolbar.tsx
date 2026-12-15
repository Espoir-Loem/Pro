import { Pressable, View } from "react-native";
import { colors } from "../utils/theme";
import type { ToolbarProps, ToolButtonProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";

/** Elements to join to the text, as the bar under the LinkedIn composer. */
export function ComposerToolbar({ tools, onPick }: ToolbarProps) {
  return (
    <View className="flex-row items-center gap-1 border-t border-line px-2 py-1">
      {tools.map((tool) => (
        <ToolButton key={tool.kind} tool={tool} onPick={onPick} />
      ))}
    </View>
  );
}

function ToolButton({ tool, onPick }: ToolButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={tool.title}
      accessibilityState={{ disabled: tool.locked }}
      disabled={tool.locked}
      onPress={() => onPick(tool)}
      className={`h-12 w-12 items-center justify-center ${tool.locked ? "opacity-40" : ""}`}
    >
      <AppIcon name={tool.icon} size={22} tintColor={colors.muted} />
    </Pressable>
  );
}
