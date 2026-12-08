import { Text } from "react-native";
import { parseRichText } from "../utils/richText";
import type { TextStyleName } from "../types";
import type { Props } from "../types/components/RichText";

export function RichText({ value, className, numberOfLines, onTextLayout }: Props) {
  return (
    <Text {...textProps(className, numberOfLines, onTextLayout)}>
      {parseRichText(value).map((segment, index) => (
        <Text key={index} className={styleClass(segment.style)}>
          {segment.text}
        </Text>
      ))}
    </Text>
  );
}

function textProps(
  className: string | undefined,
  numberOfLines: number | undefined,
  onTextLayout: Props["onTextLayout"],
) {
  const props = { className, numberOfLines, onTextLayout };
  return definedProps(props);
}

function definedProps(props: {
  className: string | undefined;
  numberOfLines: number | undefined;
  onTextLayout: Props["onTextLayout"];
}) {
  return {
    ...(props.className === undefined ? {} : { className: props.className }),
    ...(props.numberOfLines === undefined ? {} : { numberOfLines: props.numberOfLines }),
    ...(props.onTextLayout === undefined ? {} : { onTextLayout: props.onTextLayout }),
  };
}

function styleClass(style: TextStyleName): string {
  if (style === "bold") return "font-bold";
  if (style === "italic") return "italic";
  if (style === "code") return "font-mono";
  return "";
}
