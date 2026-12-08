import type { Account } from "../index";

export type Props = {
  accounts: Account[];
  activeId: string;
  canCreatePage: boolean;
  onSelect: (id: string) => void;
  onCreateAccount: () => void;
  onCreateOrganization: () => void;
  onCreatePage: () => void;
};

export type ActionProps = { label: string; disabled?: boolean; onPress: () => void };

export type ActionsProps = Pick<
  Props,
  "canCreatePage" | "onCreateAccount" | "onCreateOrganization" | "onCreatePage"
>;

export type ChipProps = { account: Account; active: boolean; onPress: () => void };
