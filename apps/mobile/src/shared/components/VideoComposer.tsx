import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { videoPosters } from "../data";
import { captionCounter, captionLimit, checkVideoCaption } from "../utils/videoPost";
import { colors } from "../utils/theme";
import type { Props } from "../types/components/VideoComposer";
import { Chip } from "./Chip";
import { FieldLabel } from "./FieldLabel";
import { PublishButton } from "./PublishButton";

export function VideoComposer({ accountName, canPublish, onPublish }: Props) {
  const [caption, setCaption] = useState("");
  const [posterId, setPosterId] = useState(videoPosters[0].id);
  const [notice, setNotice] = useState("");
  const poster = videoPosters.find((item) => item.id === posterId) ?? videoPosters[0];
  const change = (value: string) => {
    setCaption(value);
    setNotice("");
  };
  const publish = () => {
    const input = { caption, poster: poster.poster, posterDeep: poster.posterDeep };
    if (onPublish(input)) return done(setCaption, setNotice);
    setNotice("Écrivez une légende de 2000 caractères au plus.");
  };
  return (
    <>
      <PosterPicker value={posterId} onChange={setPosterId} />
      <CaptionField value={caption} onChange={change} />
      <Text className="text-[12px] text-muted">Publication attribuée à {accountName}.</Text>
      <PublishButton {...publishProps(canPublish, caption, publish)} />
      <Notice message={notice} />
    </>
  );
}

function publishProps(canPublish: boolean, caption: string, onPress: () => void) {
  return {
    label: "Publier la vidéo",
    disabled: !canPublish || !checkVideoCaption(caption).ok,
    onPress,
  };
}

function done(setCaption: (value: string) => void, setNotice: (value: string) => void) {
  setCaption("");
  setNotice("Vidéo publiée dans le fil.");
}

function PosterPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <View className="gap-1">
      <FieldLabel label="Visuel" />
      <View className="flex-row flex-wrap gap-2">
        {videoPosters.map((poster) => (
          <Chip
            key={poster.id}
            label={poster.id}
            active={poster.id === value}
            onPress={() => onChange(poster.id)}
          />
        ))}
      </View>
    </View>
  );
}

function CaptionField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const counter = captionCounter(value);
  return (
    <View className="gap-1">
      <FieldLabel label="Légende" />
      <TextInput {...inputProps(value, onChange)} />
      <Text className={counterClass(counter.over)}>
        {counter.length}/{captionLimit} caractères
      </Text>
    </View>
  );
}

function inputProps(value: string, onChange: (value: string) => void) {
  return {
    value,
    onChangeText: onChange,
    placeholder: "Décrivez ce que montre la vidéo, avec **gras**, _italique_ ou `code`.",
    placeholderTextColor: colors.muted,
    multiline: true,
    textAlignVertical: "top" as const,
    className: "min-h-[88px] rounded-[14px] border border-line bg-surface p-3 text-[14px] text-ink",
  };
}

function counterClass(over: boolean) {
  return over ? "text-[12px] font-semibold text-warm" : "text-[12px] text-muted";
}

function Notice({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-[13px] font-semibold text-accent-ink">{message}</Text>;
}
