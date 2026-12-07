import type { TextLayoutEvent } from "react-native";

export const collapsedDescriptionLines = 3;

export function isDescriptionTruncated(lineCount: number): boolean {
  return lineCount > collapsedDescriptionLines;
}

export function isDescriptionToggleVisible(truncated: boolean, value: string): boolean {
  return truncated || value.trim().length > 120;
}

export function descriptionLayout(expanded: boolean, setTruncated: (value: boolean) => void) {
  return (event: TextLayoutEvent) => {
    if (expanded) return;
    setTruncated(isDescriptionTruncated(event.nativeEvent.lines.length));
  };
}
