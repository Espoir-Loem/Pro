import { Pressable, ScrollView, Text, View } from "react-native";
import type { Account } from "../types";
import { Chip } from "./Chip";

type Props = {
  accounts: Account[];
  activeId: string;
  canCreatePage: boolean;
  onSelect: (id: string) => void;
  onCreateAccount: () => void;
  onCreateOrganization: () => void;
  onCreatePage: () => void;
};

type ActionProps = { label: string; disabled?: boolean; onPress: () => void };
type ActionsProps = Pick<
  Props,
  "canCreatePage" | "onCreateAccount" | "onCreateOrganization" | "onCreatePage"
>;
type ChipProps = { account: Account; active: boolean; onPress: () => void };

const scrollProps = {
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerClassName: "gap-2 px-4",
};

export function AccountSwitcher(props: Props) {
  return (
    <View className="mt-4 gap-2">
      <AccountChips {...props} />
      <AccountActions {...props} />
    </View>
  );
}

function AccountChips(props: Props) {
  return (
    <ScrollView {...scrollProps}>
      <AccountChipList {...props} />
    </ScrollView>
  );
}

function AccountChipList({ accounts, activeId, onSelect }: Props) {
  return (
    <>
      {accounts.map((account) => (
        <AccountChip key={account.id} {...accountChipProps(account, activeId, onSelect)} />
      ))}
    </>
  );
}

function accountChipProps(account: Account, activeId: string, onSelect: (id: string) => void) {
  return { account, active: account.id === activeId, onPress: () => onSelect(account.id) };
}

function AccountChip({ account, active, onPress }: ChipProps) {
  return <Chip label={account.name} active={active} onPress={onPress} />;
}

function AccountActions(props: ActionsProps) {
  return (
    <View className="flex-row gap-2 px-4">
      <ActionButton label="Compte" onPress={props.onCreateAccount} />
      <ActionButton label="Organisation" onPress={props.onCreateOrganization} />
      <ActionButton label="Page" disabled={!props.canCreatePage} onPress={props.onCreatePage} />
    </View>
  );
}

function ActionButton({ label, disabled = false, onPress }: ActionProps) {
  return (
    <Pressable {...actionPressProps(disabled, onPress)}>
      <Text className="text-[12px] font-bold text-accent-ink">{label}</Text>
    </Pressable>
  );
}

function actionPressProps(disabled: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled },
    disabled,
    onPress,
    className: `flex-1 items-center rounded-[12px] border border-line bg-surface py-[9px] ${disabled ? "opacity-40" : ""}`,
  };
}
