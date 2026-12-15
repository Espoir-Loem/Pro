import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { checkAccountInput } from "../utils/accounts";
import { colors } from "../utils/theme";
import type { Account, AccountInput } from "../types";
import { BottomSheet } from "./BottomSheet";
import { Chip } from "./Chip";
import { FieldLabel } from "./FieldLabel";
import { SheetHeader } from "./SheetHeader";
import type {
  AccountFormMode,
  Props,
  DraftState,
  ContentProps,
  ChipProps,
  FieldProps,
} from "../types/components/AccountFormSheet";
import { SquircleView } from "./SquircleView";

const inputClass = "px-3 py-[10px] text-base text-ink";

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
      <Text className="text-xl font-extrabold text-ink">{formTitle(mode)}</Text>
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

function Field({ name, label, placeholder, fields, setFields }: FieldProps) {
  return (
    <View className="gap-1">
      <FieldLabel label={label} />
      <SquircleView radius={12} fill={colors.surface} stroke={colors.line}>
        <TextInput
          value={fields[name]}
          onChangeText={(value) => setFields({ ...fields, [name]: value })}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          className={inputClass}
        />
      </SquircleView>
    </View>
  );
}

function OrganizationPicker(props: ContentProps) {
  if (props.mode !== "page") return null;
  if (props.organizations.length === 0) return <PickerEmpty />;
  return (
    <View className="gap-1">
      <FieldLabel label="Organisation" />
      <OrganizationChips {...props} />
    </View>
  );
}

function PickerEmpty() {
  return <Text className="text-base text-muted">Aucune organisation disponible.</Text>;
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
  return <Text className="text-base font-semibold text-warm">{message}</Text>;
}

function SubmitButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable {...submitPressProps(onPress)}>
      <SquircleView radius={14} fill={colors.accent} className="items-center py-4">
        <Text className="text-base font-bold text-surface">{label}</Text>
      </SquircleView>
    </Pressable>
  );
}

function submitPressProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    onPress,
    className: "mt-1",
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
