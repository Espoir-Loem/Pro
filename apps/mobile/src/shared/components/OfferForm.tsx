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
import type { JobOfferInput } from "../types";
import { Chip } from "./Chip";
import { FieldLabel } from "./FieldLabel";
import { PublishButton } from "./PublishButton";
import type {
  Props,
  FieldProps,
  FooterProps,
  InputProps,
  ContractProps,
  TextFieldProps,
} from "../types/components/OfferForm";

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

function newDraft(): JobOfferInput {
  return { title: "", trade: "", city: "", contract: "CDI", description: "" };
}

export function OfferForm(props: Props) {
  const [draft, setDraft] = useState<JobOfferInput>(newDraft);
  const [notice, setNotice] = useState("");
  const change = (patch: Partial<JobOfferInput>) => {
    setDraft((current) => ({ ...current, ...patch }));
    setNotice("");
  };
  return (
    <>
      <OfferFields draft={draft} change={change} />
      <OfferFooter {...props} {...{ draft, setDraft, notice, setNotice }} />
    </>
  );
}

function OfferFields({ draft, change }: FieldProps) {
  return (
    <>
      <OfferInput
        label="Titre"
        value={draft.title}
        placeholder="Menuisier agenceur"
        onChange={(title) => change({ title })}
      />
      <PlaceFields draft={draft} change={change} />
      <ContractPicker value={draft.contract} onChange={(contract) => change({ contract })} />
      <DescriptionField
        value={draft.description}
        onChange={(description) => change({ description })}
      />
    </>
  );
}

function PlaceFields({ draft, change }: FieldProps) {
  return (
    <View className="flex-row gap-2">
      <OfferInput
        label="Métier"
        value={draft.trade}
        placeholder="Menuiserie"
        onChange={(trade) => change({ trade })}
      />
      <OfferInput
        label="Ville"
        value={draft.city}
        placeholder="Brazzaville"
        onChange={(city) => change({ city })}
      />
    </View>
  );
}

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

function ContractPicker({ value, onChange }: ContractProps) {
  return (
    <View className="gap-1">
      <FieldLabel label="Contrat" />
      <View className="flex-row flex-wrap gap-2">
        {contracts.map((contract) => (
          <Chip
            key={contract}
            label={contract}
            active={contract === value}
            onPress={() => onChange(contract)}
          />
        ))}
      </View>
    </View>
  );
}

function DescriptionField({ value, onChange }: TextFieldProps) {
  const counter = jobDescriptionCounter(value);
  return (
    <View className="gap-1">
      <FieldLabel label="Description" />
      <TextInput value={value} onChangeText={onChange} {...descriptionBase} />
      <Text className={counterClass(counter.over)}>
        {counter.length}/{jobDescriptionLimit} caractères
      </Text>
    </View>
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
  props.setDraft(newDraft());
  props.setNotice("Offre publiée. Elle apparaît dans l'onglet Job.");
}

function OfferNotice({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-[13px] font-semibold text-accent-ink">{message}</Text>;
}
