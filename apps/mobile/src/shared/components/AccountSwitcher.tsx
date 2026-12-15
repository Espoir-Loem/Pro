import { Pressable, ScrollView, Text, View } from "react-native";
import type { Account } from "../types";
import { Chip } from "./Chip";
import type {
  Props,
  ActionProps,
  ActionsProps,
  ChipProps,
} from "../types/components/AccountSwitcher";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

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
      <SquircleView
        radius={12}
        fill={colors.surface}
        stroke={colors.line}
        className="items-center py-[9px]"
      >
        <Text className="text-sm font-bold text-accent-ink">{label}</Text>
      </SquircleView>
    </Pressable>
  );
}

function actionPressProps(disabled: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled },
    disabled,
    onPress,
    className: `flex-1 ${disabled ? "opacity-40" : ""}`,
  };
}
