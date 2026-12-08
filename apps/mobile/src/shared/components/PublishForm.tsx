import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useNotice } from "../hooks/useNotice";
import { copy } from "../utils/copy";
import { textPostCounter, textPostLimit } from "../utils/textPost";
import { colors } from "../utils/theme";
import type { AccountKind, JobOfferInput } from "../types";
import { Chip } from "./Chip";
import { OfferForm } from "./OfferForm";
import { PublishButton } from "./PublishButton";

type Props = {
  accountName: string;
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
  onPublishText: (body: string) => boolean;
  onPublishOffer: (input: JobOfferInput) => boolean;
};

type Mode = "video" | "text" | "offer";
type BodyProps = Props & { mode: Mode };
type Counter = ReturnType<typeof textPostCounter>;
type TextBodyProps = Props & {
  body: string;
  setBody: (value: string) => void;
  notice: string;
  setNotice: (value: string) => void;
  counter: Counter;
};

const bodyInputClass =
  "min-h-[140px] rounded-[14px] border border-line bg-surface p-3 text-[14px] text-ink";
const bodyTextProps = { multiline: true, textAlignVertical: "top" as const };

export function PublishForm(props: Props) {
  const [mode, setMode] = useState<Mode>("video");
  const showOffer = props.accountKind === "organization";
  return (
    <>
      <ModePicker {...{ mode, onSelect: setMode, showOffer }} />
      <PublishBody {...props} mode={mode} />
    </>
  );
}

type PickerProps = { mode: Mode; onSelect: (mode: Mode) => void; showOffer: boolean };
type ModeChipProps = { label: string; value: Mode; mode: Mode; onSelect: (mode: Mode) => void };

function ModePicker({ mode, onSelect, showOffer }: PickerProps) {
  return (
    <View className="flex-row gap-2">
      <ModeChip label="Vidéo" value="video" mode={mode} onSelect={onSelect} />
      <ModeChip label="Texte" value="text" mode={mode} onSelect={onSelect} />
      {showOffer ? <ModeChip label="Offre" value="offer" mode={mode} onSelect={onSelect} /> : null}
    </View>
  );
}

function ModeChip({ label, value, mode, onSelect }: ModeChipProps) {
  return <Chip label={label} active={mode === value} onPress={() => onSelect(value)} />;
}

function PublishBody(props: BodyProps) {
  return (
    <>
      {publishBlocked(props) ? <RoleWarning /> : null}
      <ModeContent {...props} />
    </>
  );
}

function publishBlocked({ mode, canPublish, canPublishOffer }: BodyProps) {
  return mode === "offer" ? !canPublishOffer : !canPublish;
}

function ModeContent(props: BodyProps) {
  if (props.mode === "text") return <TextForm {...props} />;
  if (props.mode === "offer") return <OfferSection {...props} />;
  return <VideoForm canPublish={props.canPublish} />;
}

function OfferSection({ accountName, canPublishOffer, onPublishOffer }: BodyProps) {
  if (!canPublishOffer) return <OfferLocked />;
  return (
    <OfferForm accountName={accountName} canPublish={canPublishOffer} onPublish={onPublishOffer} />
  );
}

function OfferLocked() {
  return (
    <View className="rounded-[14px] bg-warm-soft p-3">
      <Text className="text-[13px] leading-[19px] text-ink">
        Ce rôle ne permet pas de publier une offre. Attribuez le rôle recruteur à cette page.
      </Text>
    </View>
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

type NoticeState = ReturnType<typeof useNotice>;

const videoUnavailable = "La sélection de vidéo n'est pas disponible dans ce prototype local.";

function VideoForm({ canPublish }: { canPublish: boolean }) {
  const notice = useNotice();
  return <VideoFormBody canPublish={canPublish} notice={notice} />;
}

function VideoFormBody({ canPublish, notice }: { canPublish: boolean; notice: NoticeState }) {
  return (
    <>
      <VideoFields notice={notice} />
      <VideoFooter canPublish={canPublish} notice={notice} />
    </>
  );
}

function VideoFields({ notice }: { notice: NoticeState }) {
  return (
    <>
      <DropZone onPress={() => notice.show(videoUnavailable)} />
      <CaptionField />
      <SubtitleNote />
    </>
  );
}

function VideoFooter({ canPublish, notice }: { canPublish: boolean; notice: NoticeState }) {
  return (
    <>
      <PublishButton {...videoPublishProps(canPublish, notice)} />
      <Notice message={notice.message} />
    </>
  );
}

function videoPublishProps(canPublish: boolean, notice: NoticeState) {
  return {
    label: "Envoyer pour vérification",
    disabled: !canPublish,
    onPress: () => notice.show("Vidéo envoyée pour vérification."),
  };
}

function DropZone({ onPress }: { onPress: () => void }) {
  return (
    <Pressable {...dropZoneProps(onPress)}>
      <Text className="text-[16px] font-bold text-accent-ink">Choisir une vidéo</Text>
      <Text className="text-[12px] text-accent-ink">60 secondes et 200 Mo au plus</Text>
    </Pressable>
  );
}

function dropZoneProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    onPress,
    className:
      "h-[170px] items-center justify-center gap-[6px] rounded-[22px] border border-dashed border-accent bg-accent-soft",
  };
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
  const changeBody = (value: string) => {
    setBody(value);
    setNotice("");
  };
  return <TextFormBody {...textBodyState(props, body, changeBody, notice, setNotice)} />;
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
