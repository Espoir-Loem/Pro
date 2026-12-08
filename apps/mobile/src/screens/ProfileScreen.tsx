import { useState } from "react";
import { Text, View } from "react-native";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import {
  accountKindLabel,
  accountStats,
  creatableOrganizations,
  roleLabels,
} from "../shared/utils/accounts";
import { canManagePages } from "../shared/utils/permissions";
import { AccountFormSheet } from "../shared/components/AccountFormSheet";
import type { AccountFormMode } from "../shared/types/components/AccountFormSheet";
import { AccountSwitcher } from "../shared/components/AccountSwitcher";
import { MascotEditor } from "../shared/components/MascotEditor";
import { Avatar } from "../shared/components/Avatar";
import { RoleEditor } from "../shared/components/RoleEditor";
import { TextPostList } from "../shared/components/TextPostList";
import { useApp } from "../shared/hooks/useApp";
import type { AccountsState } from "../shared/types/hooks/useAccounts";
import type { Account, AccountInput, Stat } from "../shared/types";
import type { BodyProps, FormProps } from "../shared/types/screens/ProfileScreen";

export function ProfileScreen() {
  const { accounts: state } = useApp();
  const [formMode, setFormMode] = useState<AccountFormMode | null>(null);
  return (
    <ScreenScroll padded={false}>
      <View className="h-[92px] bg-accent-ink" />
      <ProfileBody state={state} onCreate={setFormMode} />
      <ProfileForm mode={formMode} state={state} onClose={() => setFormMode(null)} />
    </ScreenScroll>
  );
}

function ProfileBody({ state, onCreate }: BodyProps) {
  return (
    <>
      <Identity account={state.activeAccount} />
      <AccountSwitcher {...switcherProps(state, onCreate)} />
      <ProfilePanels state={state} />
    </>
  );
}

function ProfilePanels({ state }: { state: AccountsState }) {
  return (
    <>
      <ProfileSummary state={state} />
      <ProfileRole state={state} />
      <MascotEditor
        value={state.activeAccount.mascot}
        onChange={(animal) => state.changeMascot(state.activeAccount.id, animal)}
      />
      <RoleNote canPublish={state.canPublish} />
      <TextPostList posts={state.activePosts} />
    </>
  );
}

function ProfileSummary({ state }: { state: AccountsState }) {
  return (
    <>
      <StatsRow stats={accountStats(state.activeAccount, state.activePosts.length)} />
      <AboutCard account={state.activeAccount} />
    </>
  );
}

function ProfileRole({ state }: { state: AccountsState }) {
  return (
    <RoleEditor
      account={state.activeAccount}
      canManage={canManagePages(state.activeAccount)}
      onChange={(role) => state.changeRole(state.activeAccount.id, role)}
    />
  );
}

function switcherProps(state: AccountsState, onCreate: (mode: AccountFormMode) => void) {
  return {
    accounts: state.accounts,
    activeId: state.activeAccount.id,
    canCreatePage: creatableOrganizations(state.accounts).length > 0,
    onSelect: state.switchAccount,
    ...creationActions(onCreate),
  };
}

function creationActions(onCreate: (mode: AccountFormMode) => void) {
  return {
    onCreateAccount: () => onCreate("personal"),
    onCreateOrganization: () => onCreate("organization"),
    onCreatePage: () => onCreate("page"),
  };
}

function ProfileForm({ mode, state, onClose }: FormProps) {
  if (mode === null) return null;
  return <AccountFormSheet {...accountFormProps(mode, state, onClose)} />;
}

function accountFormProps(mode: AccountFormMode, state: AccountsState, onClose: () => void) {
  return {
    mode,
    organizations: creatableOrganizations(state.accounts),
    onClose,
    onSubmit: submit(state),
  };
}

function submit(state: AccountsState) {
  return (input: AccountInput, parentId: string | null) => {
    if (parentId) state.createPage(parentId, input);
    else state.createAccount(input);
  };
}

function Identity({ account }: { account: Account }) {
  return (
    <View className="-mt-8 items-center gap-1">
      <Avatar {...avatarProps(account)} />
      <IdentityName account={account} />
      <IdentityKind account={account} />
      <IdentityPlace account={account} />
    </View>
  );
}

function avatarProps(account: Account) {
  return { seed: account.name, animal: account.mascot, size: 64 };
}

function IdentityName({ account }: { account: Account }) {
  return <Text className="mt-2 text-[20px] font-extrabold text-ink">{account.name}</Text>;
}

function IdentityKind({ account }: { account: Account }) {
  const label = accountKindLabel(account) + " · " + roleLabels[account.role];
  return (
    <Text className="text-[11px] font-extrabold tracking-[0.6px] text-accent-ink uppercase">
      {label}
    </Text>
  );
}

function IdentityPlace({ account }: { account: Account }) {
  return (
    <Text className="text-[13px] text-muted">
      {account.trade}, {account.city}
    </Text>
  );
}

function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <View className="mx-4 mt-4 flex-row rounded-[14px] border border-line bg-surface py-3">
      {stats.map((stat) => (
        <StatCell key={stat.label} stat={stat} />
      ))}
    </View>
  );
}

function StatCell({ stat }: { stat: Stat }) {
  return (
    <View className="flex-1 items-center gap-[2px]">
      <Text className="text-[17px] font-extrabold text-ink">{stat.value}</Text>
      <Text className="text-[11px] tracking-[0.6px] text-muted uppercase">{stat.label}</Text>
    </View>
  );
}

function AboutCard({ account }: { account: Account }) {
  const bio = account.bio.length > 0 ? account.bio : "Aucune présentation pour ce compte.";
  return (
    <View className="mx-4 mt-4 gap-[6px] rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[14px] font-extrabold text-ink">À propos</Text>
      <Text className="text-[13px] leading-[19px] text-muted">{bio}</Text>
    </View>
  );
}

function RoleNote({ canPublish }: { canPublish: boolean }) {
  if (canPublish) return null;
  return (
    <View className="mx-4 mt-4 rounded-[14px] bg-warm-soft p-3">
      <Text className="text-[13px] leading-[19px] text-ink">
        La publication de vidéos et de textes est désactivée pour ce rôle.
      </Text>
    </View>
  );
}
