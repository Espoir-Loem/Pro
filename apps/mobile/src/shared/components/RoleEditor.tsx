import { Text, View } from "react-native";
import { roleLabels, roleOptions } from "../utils/accounts";
import type { Account, AccountRole } from "../types";
import { Chip } from "./Chip";

type Props = {
  account: Account;
  canManage: boolean;
  onChange: (role: AccountRole) => void;
};

export function RoleEditor({ account, canManage, onChange }: Props) {
  if (account.kind !== "organization" || !canManage) return null;
  return (
    <View className="mx-4 mt-4 gap-2 rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[14px] font-extrabold text-ink">Rôle sur cette page</Text>
      <RoleChoices account={account} onChange={onChange} />
    </View>
  );
}

function RoleChoices({ account, onChange }: Omit<Props, "canManage">) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {roleOptions.map((role) => (
        <RoleChip key={role} {...roleChipProps(role, account, onChange)} />
      ))}
    </View>
  );
}

function roleChipProps(role: AccountRole, account: Account, onChange: (role: AccountRole) => void) {
  return { label: roleLabels[role], active: role === account.role, onPress: () => onChange(role) };
}

type ChipProps = { label: string; active: boolean; onPress: () => void };

function RoleChip({ label, active, onPress }: ChipProps) {
  return <Chip label={label} active={active} onPress={onPress} />;
}
