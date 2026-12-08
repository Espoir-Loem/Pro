import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { copy } from "../copy";
import { textPostCounter, textPostLimit } from "../textPost";
import { colors } from "../theme";
import { Chip } from "./Chip";

type Props = {
  accountName: string;
  canPublish: boolean;
  onPublishText: (body: string) => boolean;
};

type Mode = "video" | "text";
type BodyProps = Props & { mode: Mode };
type Counter = ReturnType<typeof textPostCounter>;
type TextBodyProps = Props & {
  body: string;
  setBody: (value: string) => void;
  notice: string;
  setNotice: (value: string) => void;
  counter: Counter;
};
type ButtonProps = { label: string; disabled: boolean; onPress?: () => void };

const bodyInputClass =
  "min-h-[140px] rounded-[14px] border border-line bg-surface p-3 text-[14px] text-ink";
const bodyTextProps = { multiline: true, textAlignVertical: "top" as const };

export function PublishForm(props: Props) {
  const [mode, setMode] = useState<Mode>("video");
  return (
    <>
      <ModePicker mode={mode} onSelect={setMode} />
      <PublishBody {...props} mode={mode} />
    </>
  );
}

function ModePicker({ mode, onSelect }: { mode: Mode; onSelect: (mode: Mode) => void }) {
  return (
    <View className="flex-row gap-2">
      <Chip label="Vidéo" active={mode === "video"} onPress={() => onSelect("video")} />
      <Chip label="Texte" active={mode === "text"} onPress={() => onSelect("text")} />
    </View>
  );
}

function PublishBody({ mode, accountName, canPublish, onPublishText }: BodyProps) {
  return (
    <>
      {canPublish ? null : <RoleWarning />}
      {mode === "video" ? <VideoForm canPublish={canPublish} /> : null}
      {mode === "text" ? <TextForm {...{ accountName, canPublish, onPublishText }} /> : null}
    </>
  );
}

function RoleWarning() {
  return (
    <View className="rounded-[14px] bg-warm-soft p-3">
      <Text className="text-[13px] leading-[19px] text-ink">
        Ce rôle ne permet pas de publier sur ce compte.
      </Text>
    </View>
  );
}

function VideoForm({ canPublish }: { canPublish: boolean }) {
  return (
    <>
      <DropZone />
      <CaptionField />
      <SubtitleNote />
      <PublishButton label="Envoyer pour vérification" disabled={!canPublish} />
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

function TextForm(props: Props) {
  const [body, setBody] = useState("");
  const [notice, setNotice] = useState("");
  return <TextFormBody {...textBodyState(props, body, setBody, notice, setNotice)} />;
}

function textBodyState(
  props: Props,
  body: string,
  setBody: (value: string) => void,
  notice: string,
  setNotice: (value: string) => void,
): TextBodyProps {
  return { ...props, body, setBody, notice, setNotice, counter: textPostCounter(body) };
}

function TextFormBody(props: TextBodyProps) {
  return (
    <>
      <TextInput {...bodyInputProps(props)} />
      <TextFormFooter {...props} />
      <Notice message={props.notice} />
    </>
  );
}

function TextFormFooter(props: TextBodyProps) {
  return (
    <>
      <CounterLine counter={props.counter} />
      <AttributionNote accountName={props.accountName} />
      <TextPublishButton {...props} />
    </>
  );
}

function CounterLine({ counter }: { counter: Counter }) {
  return (
    <Text className={counterClass(counter.over)}>
      {counter.length}/{textPostLimit} caractères
    </Text>
  );
}

function counterClass(over: boolean) {
  return over ? "text-[12px] font-semibold text-warm" : "text-[12px] text-muted";
}

function AttributionNote({ accountName }: { accountName: string }) {
  return <Text className="text-[12px] text-muted">Publication attribuée à {accountName}.</Text>;
}

function TextPublishButton(props: TextBodyProps) {
  return <PublishButton {...textPublishProps(props)} />;
}

function textPublishProps(props: TextBodyProps) {
  return {
    label: "Publier le texte",
    disabled: textDisabled(props),
    onPress: () => publishText(props),
  };
}

function textDisabled({ canPublish, counter }: TextBodyProps) {
  return !canPublish || counter.length === 0 || counter.over;
}

function publishText(props: TextBodyProps) {
  if (!props.onPublishText(props.body)) return;
  props.setBody("");
  props.setNotice("Texte publié sur " + props.accountName + ".");
}

function bodyInputProps({ body, setBody }: TextBodyProps) {
  return {
    value: body,
    onChangeText: setBody,
    placeholder: "Votre texte, 500 caractères au plus",
    placeholderTextColor: colors.muted,
    ...bodyTextProps,
    className: bodyInputClass,
  };
}

function Notice({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-[13px] font-semibold text-accent-ink">{message}</Text>;
}

function PublishButton({ label, disabled, onPress }: ButtonProps) {
  return (
    <Pressable {...publishPressProps(disabled, onPress)}>
      <Text className="text-[14px] font-bold text-surface">{label}</Text>
    </Pressable>
  );
}

function publishPressProps(disabled: boolean, onPress?: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled },
    disabled,
    onPress,
    className: `items-center rounded-[14px] bg-accent py-4 ${disabled ? "opacity-40" : ""}`,
  };
}
