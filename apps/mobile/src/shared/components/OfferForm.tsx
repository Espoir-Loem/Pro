import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import {
  checkJobOffer,
  contracts,
  jobDescriptionCounter,
  jobDescriptionLimit,
  jobFailureMessage,
} from "../utils/jobs";
import { colors } from "../utils/theme";
import type { JobContract, JobOfferInput } from "../types";
import { Chip } from "./Chip";
import { FieldLabel } from "./FieldLabel";
import { PublishButton } from "./PublishButton";

type Props = {
  accountName: string;
  canPublish: boolean;
  onPublish: (input: JobOfferInput) => boolean;
};

type Change = (patch: Partial<JobOfferInput>) => void;
type FieldProps = { draft: JobOfferInput; change: Change };
type FooterProps = Props & {
  draft: JobOfferInput;
  setDraft: (draft: JobOfferInput) => void;
  notice: string;
  setNotice: (notice: string) => void;
};

const emptyDraft: JobOfferInput = {
  title: "",
  trade: "",
  city: "",
  contract: "CDI",
  description: "",
};

const inputClass = "rounded-[12px] border border-line bg-surface p-3 text-[14px] text-ink";
const descriptionClass =
  "min-h-[120px] rounded-[12px] border border-line bg-surface p-3 text-[14px] text-ink";
const descriptionBase = {
  placeholder: "Décrivez le poste, les tâches et les conditions.",
  placeholderTextColor: colors.muted,
  multiline: true,
  textAlignVertical: "top" as const,
  className: descriptionClass,
};

export function OfferForm(props: Props) {
  const [draft, setDraft] = useState<JobOfferInput>(emptyDraft);
  const [notice, setNotice] = useState("");
  return <OfferBody {...props} {...{ draft, setDraft, notice, setNotice }} />;
}

function OfferBody(props: FooterProps) {
  const change = (patch: Partial<JobOfferInput>) => props.setDraft({ ...props.draft, ...patch });
  return (
    <>
      <OfferFields draft={props.draft} change={change} />
      <OfferFooter {...props} />
    </>
  );
}

function OfferFields({ draft, change }: FieldProps) {
  return (
    <>
      <TitleField draft={draft} change={change} />
      <PlaceFields draft={draft} change={change} />
      <ContractPicker value={draft.contract} onChange={contractChange(change)} />
      <DescriptionField value={draft.description} onChange={descriptionChange(change)} />
    </>
  );
}

function TitleField({ draft, change }: FieldProps) {
  return (
    <OfferInput
      label="Titre"
      value={draft.title}
      placeholder="Menuisier agenceur"
      onChange={titleChange(change)}
    />
  );
}

function titleChange(change: Change) {
  return (title: string) => change({ title });
}

function PlaceFields({ draft, change }: FieldProps) {
  return (
    <View className="flex-row gap-2">
      <TradeField draft={draft} change={change} />
      <CityField draft={draft} change={change} />
    </View>
  );
}

function TradeField({ draft, change }: FieldProps) {
  return (
    <OfferInput
      label="Métier"
      value={draft.trade}
      placeholder="Menuiserie"
      onChange={tradeChange(change)}
    />
  );
}

function CityField({ draft, change }: FieldProps) {
  return (
    <OfferInput
      label="Ville"
      value={draft.city}
      placeholder="Brazzaville"
      onChange={cityChange(change)}
    />
  );
}

function tradeChange(change: Change) {
  return (trade: string) => change({ trade });
}

function cityChange(change: Change) {
  return (city: string) => change({ city });
}

function contractChange(change: Change) {
  return (contract: JobContract) => change({ contract });
}

function descriptionChange(change: Change) {
  return (description: string) => change({ description });
}

type InputProps = {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};

function OfferInput({ label, value, placeholder, onChange }: InputProps) {
  return (
    <View className="flex-1 gap-1">
      <FieldLabel label={label} />
      <TextInput {...inputProps(value, placeholder, onChange)} />
    </View>
  );
}

function inputProps(value: string, placeholder: string, onChange: (value: string) => void) {
  return {
    value,
    onChangeText: onChange,
    placeholder,
    placeholderTextColor: colors.muted,
    className: inputClass,
  };
}

type ContractProps = { value: JobContract; onChange: (value: JobContract) => void };
type TextFieldProps = { value: string; onChange: (value: string) => void };

function ContractPicker({ value, onChange }: ContractProps) {
  return (
    <View className="gap-1">
      <FieldLabel label="Contrat" />
      <ContractChips value={value} onChange={onChange} />
    </View>
  );
}

function ContractChips({ value, onChange }: ContractProps) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {contracts.map((contract) => contractChip({ contract, value, onChange }))}
    </View>
  );
}

type ChipArgs = {
  contract: JobContract;
  value: JobContract;
  onChange: (value: JobContract) => void;
};

function contractChip(args: ChipArgs) {
  return <Chip {...contractChipProps(args)} />;
}

function contractChipProps({ contract, value, onChange }: ChipArgs) {
  return {
    key: contract,
    label: contract,
    active: contract === value,
    onPress: () => onChange(contract),
  };
}

function DescriptionField({ value, onChange }: TextFieldProps) {
  return (
    <View className="gap-1">
      <FieldLabel label="Description" />
      <DescriptionInput value={value} onChange={onChange} />
      <DescriptionCounter value={value} />
    </View>
  );
}

function DescriptionInput({ value, onChange }: TextFieldProps) {
  return <TextInput value={value} onChangeText={onChange} {...descriptionBase} />;
}

function DescriptionCounter({ value }: { value: string }) {
  const counter = jobDescriptionCounter(value);
  return (
    <Text className={counterClass(counter.over)}>
      {counter.length}/{jobDescriptionLimit} caractères
    </Text>
  );
}

function counterClass(over: boolean) {
  return over ? "text-[12px] font-semibold text-warm" : "text-[12px] text-muted";
}

function OfferFooter(props: FooterProps) {
  const disabled = !props.canPublish || !checkJobOffer(props.draft).ok;
  return (
    <>
      <OfferAttribution accountName={props.accountName} />
      <OfferNotice message={props.notice} />
      <PublishButton {...offerButtonProps(props, disabled)} />
    </>
  );
}

function offerButtonProps(props: FooterProps, disabled: boolean) {
  return { label: "Publier l'offre", disabled, onPress: () => submit(props) };
}

function OfferAttribution({ accountName }: { accountName: string }) {
  return <Text className="text-[12px] text-muted">Publication attribuée à {accountName}.</Text>;
}

function submit(props: FooterProps) {
  if (!props.canPublish) return props.setNotice("Votre rôle ne permet pas de publier une offre.");
  if (props.onPublish(props.draft)) return published(props);
  const check = checkJobOffer(props.draft);
  props.setNotice(check.ok ? "Offre refusée." : jobFailureMessage(check.reason));
}

function published(props: FooterProps) {
  props.setDraft(emptyDraft);
  props.setNotice("Offre publiée. Elle apparaît dans l'onglet Job.");
}

function OfferNotice({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-[13px] font-semibold text-accent-ink">{message}</Text>;
}
