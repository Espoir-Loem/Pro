import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { copy } from "../copy";
import { colors } from "../theme";

export function PublishScreen() {
  return (
    <ScrollView className="flex-1 bg-canvas" contentContainerClassName="gap-3 px-4 pb-8">
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Add</Text>
      <PublishForm />
    </ScrollView>
  );
}

export function PublishForm() {
  return (
    <>
      <DropZone />
      <CaptionField />
      <SubtitleNote />
      <PublishButton />
    </>
  );
}

function DropZone() {
  return (
    <View className="h-[170px] items-center justify-center gap-[6px] rounded-[22px] border border-dashed border-accent bg-accent-soft">
      <Text className="text-[16px] font-bold text-accent-ink">Choisir une vidéo</Text>
      <Text className="text-[12px] text-accent-ink">60 secondes et 200 Mo au plus</Text>
    </View>
  );
}

function CaptionField() {
  return <TextInput {...captionProps} />;
}

const captionProps = {
  placeholder: copy.publishCaption,
  placeholderTextColor: colors.muted,
  multiline: true,
  textAlignVertical: "top" as const,
  className: "min-h-[88px] rounded-[14px] border border-line bg-surface p-3 text-[14px] text-ink",
};

function SubtitleNote() {
  return (
    <View className="gap-1 rounded-[14px] bg-warm-soft p-3">
      <Text className="text-[12px] font-extrabold tracking-[0.6px] text-warm uppercase">
        Sous-titres
      </Text>
      <Text className="text-[13px] leading-[19px] text-ink">{copy.subtitles}</Text>
    </View>
  );
}

function PublishButton() {
  return (
    <Pressable className="items-center rounded-[14px] bg-accent py-4">
      <Text className="text-[14px] font-bold text-surface">Envoyer pour vérification</Text>
    </Pressable>
  );
}
