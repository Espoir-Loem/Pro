import type { Account, AccountRole } from "../index";

export type Props = {
  account: Account;
  canManage: boolean;
  onChange: (role: AccountRole) => void;
};

export type ChipProps = { label: string; active: boolean; onPress: () => void };
