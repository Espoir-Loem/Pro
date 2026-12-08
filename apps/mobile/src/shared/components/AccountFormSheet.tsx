import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { checkAccountInput } from "../utils/accounts";
import { colors } from "../utils/theme";
import type { Account, AccountInput } from "../types";
import { BottomSheet } from "./BottomSheet";
import { Chip } from "./Chip";
import { SheetHeader } from "./SheetHeader";

export type AccountFormMode = "personal" | "organization" | "page";

type Props = {
  mode: AccountFormMode;
  organizations: Account[];
  onClose: () => void;
  onSubmit: (input: AccountInput, parentId: string | null) => void;
};

type DraftState = { name: string; trade: string; city: string; parentId: string };
type ContentProps = Props & {
  fields: DraftState;
  setFields: (next: DraftState) => void;
  error: string;
  setError: (message: string) => void;
};
type FieldName = "name" | "trade" | "city";
type ChipProps = {
  organization: Account;
  fields: DraftState;
  setFields: (next: DraftState) => void;
};

const inputClass =
  "rounded-[12px] border border-line bg-surface px-3 py-[10px] text-[14px] text-ink";

export function AccountFormSheet(props: Props) {
  const form = useDraftForm(props.organizations);
  return <AccountFormContent {...props} {...form} />;
}

function useDraftForm(organizations: Account[]) {
  const [fields, setFields] = useState<DraftState>(() => initialDraft(organizations));
  const [error, setError] = useState("");
  return { fields, setFields, error, setError };
}

function initialDraft(organizations: Account[]): DraftState {
  return { name: "", trade: "", city: "", parentId: organizations[0]?.id ?? "" };
}

function AccountFormContent(props: ContentProps) {
  return (
    <BottomSheet visible onClose={props.onClose}>
      <FormHead mode={props.mode} onClose={props.onClose} />
      <FormBody {...props} />
    </BottomSheet>
  );
}

function FormHead({ mode, onClose }: { mode: AccountFormMode; onClose: () => void }) {
  return (
    <SheetHeader onClose={onClose}>
      <Text className="text-[17px] font-extrabold text-ink">{formTitle(mode)}</Text>
    </SheetHeader>
  );
}

function FormBody(props: ContentProps) {
  return (
    <View className="mt-3 gap-2">
      <DraftFields {...props} />
      <OrganizationPicker {...props} />
      <ErrorNote message={props.error} />
      <SubmitButton {...submitProps(props)} />
    </View>
  );
}

function DraftFields({ fields, setFields }: ContentProps) {
  return (
    <>
      <Field name="name" label="Nom" placeholder="Nom affiché" {...{ fields, setFields }} />
      <Field name="trade" label="Métier" placeholder="Menuiserie" {...{ fields, setFields }} />
      <Field name="city" label="Ville" placeholder="Brazzaville" {...{ fields, setFields }} />
    </>
  );
}

type FieldProps = {
  name: FieldName;
  label: string;
  placeholder: string;
  fields: DraftState;
  setFields: (next: DraftState) => void;
};

function Field({ name, label, placeholder, fields, setFields }: FieldProps) {
  return (
    <View className="gap-1">
      <FieldLabel label={label} />
      <FieldInput name={name} placeholder={placeholder} {...{ fields, setFields }} />
    </View>
  );
}

function FieldLabel({ label }: { label: string }) {
  return (
    <Text className="text-[11px] font-extrabold tracking-[0.6px] text-muted uppercase">
      {label}
    </Text>
  );
}

type FieldInputProps = {
  name: FieldName;
  placeholder: string;
  fields: DraftState;
  setFields: (next: DraftState) => void;
};

function FieldInput({ name, placeholder, fields, setFields }: FieldInputProps) {
  return <TextInput {...fieldInputProps({ name, placeholder, fields, setFields })} />;
}

function fieldInputProps({ name, placeholder, fields, setFields }: FieldInputProps) {
  return {
    value: fields[name],
    onChangeText: (value: string) => setFields({ ...fields, [name]: value }),
    placeholder,
    placeholderTextColor: colors.muted,
    className: inputClass,
  };
}

function OrganizationPicker(props: ContentProps) {
  if (props.mode !== "page") return null;
  if (props.organizations.length === 0) return <PickerEmpty />;
  return <PickerBody {...props} />;
}

function PickerEmpty() {
  return <Text className="text-[13px] text-muted">Aucune organisation disponible.</Text>;
}

function PickerBody(props: ContentProps) {
  return (
    <View className="gap-1">
      <FieldLabel label="Organisation" />
      <OrganizationChips {...props} />
    </View>
  );
}

function OrganizationChips({ organizations, fields, setFields }: ContentProps) {
  const chip = { fields, setFields };
  return (
    <View className="flex-row flex-wrap gap-2">
      {organizations.map((organization) => (
        <OrganizationChip key={organization.id} organization={organization} {...chip} />
      ))}
    </View>
  );
}

function OrganizationChip({ organization, fields, setFields }: ChipProps) {
  return (
    <Chip
      label={organization.name}
      active={organization.id === fields.parentId}
      onPress={() => setFields({ ...fields, parentId: organization.id })}
    />
  );
}

function ErrorNote({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-[13px] font-semibold text-warm">{message}</Text>;
}

function SubmitButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable {...submitPressProps(onPress)}>
      <Text className="text-[14px] font-bold text-surface">{label}</Text>
    </Pressable>
  );
}

function submitPressProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    onPress,
    className: "mt-1 items-center rounded-[14px] bg-accent py-4",
  };
}

function submitProps(props: ContentProps) {
  return { label: submitLabel(props.mode), onPress: () => submitDraft(props) };
}

function submitDraft(props: ContentProps) {
  const input = draftInput(props);
  const failure = draftFailure(input, props.mode, props.fields.parentId);
  if (failure.length > 0) return props.setError(failure);
  props.onSubmit(input, props.mode === "page" ? props.fields.parentId : null);
  props.onClose();
}

function draftInput({ mode, fields }: ContentProps): AccountInput {
  return {
    kind: kindOf(mode),
    name: fields.name,
    trade: fields.trade,
    city: fields.city,
    parentId: mode === "page" ? fields.parentId : null,
  };
}

function kindOf(mode: AccountFormMode): AccountInput["kind"] {
  return mode === "personal" ? "personal" : "organization";
}

function draftFailure(input: AccountInput, mode: AccountFormMode, parentId: string) {
  if (mode === "page" && parentId.length === 0) return "Choisissez une organisation.";
  const check = checkAccountInput(input);
  return check.ok ? "" : check.message;
}

function formTitle(mode: AccountFormMode) {
  if (mode === "personal") return "Nouveau compte personnel";
  if (mode === "organization") return "Nouvelle organisation";
  return "Nouvelle page rattachée";
}

function submitLabel(mode: AccountFormMode) {
  return mode === "page" ? "Créer la page" : "Créer le compte";
}
