import { Text, View } from "react-native";
import { roleLabels, roleOptions } from "../utils/accounts";
import type { Account, AccountRole } from "../types";
import { Chip } from "./Chip";
import type { Props, ChipProps } from "../types/components/RoleEditor";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

export function RoleEditor({ account, canManage, onChange }: Props) {
  if (account.kind !== "organization" || !canManage) return null;
  return (
    <SquircleView
      radius={14}
      fill={colors.surface}
      stroke={colors.line}
      className="mx-4 mt-4 gap-2 p-3"
    >
      <Text className="text-base font-extrabold text-ink">Rôle sur cette page</Text>
      <RoleChoices account={account} onChange={onChange} />
    </SquircleView>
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

function RoleChip({ label, active, onPress }: ChipProps) {
  return <Chip label={label} active={active} onPress={onPress} />;
}
