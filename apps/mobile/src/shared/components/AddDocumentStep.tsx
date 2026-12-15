import { Pressable, Text, View } from "react-native";
import { sharedDocuments } from "../data/documents";
import { documentMeta } from "../utils/mediaPost";
import { colors } from "../utils/theme";
import type { AddFlowStepProps, DocumentRowProps } from "../types/components/AddPostSteps";
import { AppIcon } from "./AppIcon";
import { FieldLabel } from "./FieldLabel";
import { SquircleView } from "./SquircleView";

export function AddDocumentStep({ flow }: AddFlowStepProps) {
  return (
    <View className="gap-1.5">
      <FieldLabel label="Document" />
      <View className="gap-2">
        {sharedDocuments.map((document) => (
          <DocumentRow
            key={document.id}
            document={document}
            active={document.id === flow.draft.documentId}
            onPress={(documentId) => flow.patch({ documentId })}
          />
        ))}
      </View>
    </View>
  );
}

function DocumentRow({ document, active, onPress }: DocumentRowProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: active }}
      accessibilityLabel={`${document.title}, ${documentMeta(document)}`}
      onPress={() => onPress(document.id)}
    >
      <SquircleView
        radius={16}
        fill={colors.surface}
        stroke={active ? colors.accent : colors.line}
        strokeWidth={active ? 2 : 1}
        className="flex-row items-center gap-3 p-3.5"
      >
        <SquircleView
          radius={10}
          fill={colors.warmSoft}
          className="h-11 w-11 items-center justify-center"
        >
          <AppIcon name="doc.text" size={20} tintColor={colors.warm} />
        </SquircleView>
        <View className="flex-1">
          <Text className="text-base font-semibold text-ink">{document.title}</Text>
          <Text className="text-sm text-muted">{documentMeta(document)}</Text>
        </View>
      </SquircleView>
    </Pressable>
  );
}
