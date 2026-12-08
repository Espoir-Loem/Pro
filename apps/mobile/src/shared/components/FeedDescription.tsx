import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import {
  collapsedDescriptionLines,
  descriptionLayout,
  isDescriptionToggleVisible,
} from "../utils/description";

type Props = { value: string; onOpenComments: () => void };
type ContentProps = Props & {
  expanded: boolean;
  truncated: boolean;
  setExpanded: (value: boolean) => void;
  setTruncated: (value: boolean) => void;
};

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
      <Text {...descriptionTextProps(expanded, setTruncated)}>{value}</Text>
    </Pressable>
  );
}

type DescriptionTextProps = {
  expanded: boolean;
  value: string;
  setTruncated: (value: boolean) => void;
  onOpenComments: () => void;
};

function descriptionPressProps(onOpenComments: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Ouvrir les commentaires",
    onPress: onOpenComments,
  };
}

function descriptionTextProps(expanded: boolean, setTruncated: (value: boolean) => void) {
  return {
    className: "mt-2 text-[14px] leading-5 text-white",
    numberOfLines: expanded ? undefined : collapsedDescriptionLines,
    onTextLayout: descriptionLayout(expanded, setTruncated),
  };
}

function DescriptionToggle({ expanded, truncated, value, setExpanded }: ContentProps) {
  if (!isDescriptionToggleVisible(truncated, value)) return null;
  return <DescriptionToggleButton expanded={expanded} onToggle={() => setExpanded(!expanded)} />;
}

type ToggleButtonProps = { expanded: boolean; onToggle: () => void };

function DescriptionToggleButton({ expanded, onToggle }: ToggleButtonProps) {
  return (
    <Pressable {...toggleProps(onToggle, expanded)}>
      <ToggleText expanded={expanded} />
    </Pressable>
  );
}

function ToggleText({ expanded }: { expanded: boolean }) {
  return (
    <Text className="mt-1 text-[12px] font-extrabold text-white/80">{toggleLabel(expanded)}</Text>
  );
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
