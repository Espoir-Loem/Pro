import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import {
  collapsedDescriptionLines,
  descriptionLayout,
  isDescriptionToggleVisible,
} from "../utils/description";
import { RichText } from "./RichText";
import type {
  Props,
  ContentProps,
  DescriptionTextProps,
  ToggleButtonProps,
} from "../types/components/FeedDescription";

export function FeedDescription({ value, onOpenComments }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [truncated, setTruncated] = useState(false);
  return (
    <FeedDescriptionContent
      {...{ value, onOpenComments, expanded, truncated, setExpanded, setTruncated }}
    />
  );
}

function FeedDescriptionContent(props: ContentProps) {
  if (props.value.trim().length === 0) return null;
  return (
    <View>
      <DescriptionTextSection {...props} />
      <DescriptionToggle {...props} />
    </View>
  );
}

function DescriptionTextSection({ expanded, value, setTruncated, onOpenComments }: ContentProps) {
  return <DescriptionText {...{ expanded, value, setTruncated, onOpenComments }} />;
}

function DescriptionText({ expanded, value, setTruncated, onOpenComments }: DescriptionTextProps) {
  return (
    <Pressable {...descriptionPressProps(onOpenComments)}>
      <RichText value={value} {...descriptionTextProps(expanded, setTruncated)} />
    </Pressable>
  );
}

function descriptionPressProps(onOpenComments: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Ouvrir les commentaires",
    onPress: onOpenComments,
    hitSlop: 10,
  };
}

function descriptionTextProps(expanded: boolean, setTruncated: (value: boolean) => void) {
  return {
    className: "text-base text-white",
    numberOfLines: expanded ? undefined : collapsedDescriptionLines,
    onTextLayout: descriptionLayout(expanded, setTruncated),
  };
}

function DescriptionToggle({ expanded, truncated, value, setExpanded }: ContentProps) {
  if (!isDescriptionToggleVisible(truncated, value)) return null;
  return <DescriptionToggleButton expanded={expanded} onToggle={() => setExpanded(!expanded)} />;
}

function DescriptionToggleButton({ expanded, onToggle }: ToggleButtonProps) {
  return (
    <Pressable {...toggleProps(onToggle, expanded)}>
      <ToggleText expanded={expanded} />
    </Pressable>
  );
}

function ToggleText({ expanded }: { expanded: boolean }) {
  return <Text className="mt-1 text-sm font-extrabold text-white/80">{toggleLabel(expanded)}</Text>;
}

function toggleLabel(expanded: boolean): string {
  return expanded ? "Voir moins" : "Voir plus";
}

function toggleProps(onToggle: () => void, expanded: boolean) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: toggleLabel(expanded),
    onPress: onToggle,
    hitSlop: 8,
  };
}
