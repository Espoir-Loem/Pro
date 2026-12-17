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
import { ExperienceList } from "../shared/components/ExperienceList";
import { PortfolioGrid } from "../shared/components/PortfolioGrid";
import { ProfileHero } from "../shared/components/ProfileHero";
import { portfolioOf } from "../shared/utils/portfolio";
import { RoleEditor } from "../shared/components/RoleEditor";
import { TextPostList } from "../shared/components/TextPostList";
import { useApp } from "../shared/hooks/useApp";
import type { AccountsState } from "../shared/types/hooks/useAccounts";
import type { Account, AccountInput, Portfolio, Stat } from "../shared/types";
import type { BodyProps, FormProps } from "../shared/types/screens/ProfileScreen";

export function ProfileScreen() {
  const { accounts: state } = useApp();
  const [formMode, setFormMode] = useState<AccountFormMode | null>(null);
  return (
    <ScreenScroll padded={false} headerPadding={false}>
      <ProfileBody state={state} onCreate={setFormMode} />
      <ProfileForm mode={formMode} state={state} onClose={() => setFormMode(null)} />
    </ScreenScroll>
  );
}

function ProfileBody({ state, onCreate }: BodyProps) {
  const portfolio = portfolioOf(state.activeAccount.id);
  return (
    <>
      <ProfileHero {...heroProps(state.activeAccount, portfolio)} />
      <ProfileSummary state={state} />
      <PortfolioGrid works={portfolio.works} />
      <ExperienceList experiences={portfolio.experiences} />
      <SectionTitle label="Comptes et rôles" />
      <AccountSwitcher {...switcherProps(state, onCreate)} />
      <ProfilePanels state={state} />
    </>
  );
}

function heroProps(account: Account, portfolio: Portfolio) {
  return {
    account,
    portfolio,
    roleLabel: accountKindLabel(account) + " · " + roleLabels[account.role],
  };
}

function SectionTitle({ label }: { label: string }) {
  return <Text className="mx-4 mt-8 mb-1 text-xl font-extrabold text-ink">{label}</Text>;
}

function ProfilePanels({ state }: { state: AccountsState }) {
  return (
    <>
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

function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <View className="mx-4 mt-6 flex-row border-y border-line py-4">
      {stats.map((stat) => (
        <StatCell key={stat.label} stat={stat} />
      ))}
    </View>
  );
}

function StatCell({ stat }: { stat: Stat }) {
  return (
    <View className="flex-1 items-center gap-0.5">
      <Text className="text-xl font-extrabold text-ink">{stat.value}</Text>
      <Text className="text-sm text-muted">{stat.label}</Text>
    </View>
  );
}

function AboutCard({ account }: { account: Account }) {
  const bio = account.bio.length > 0 ? account.bio : "Aucune présentation pour ce compte.";
  return (
    <View className="mx-4 mt-8 gap-2">
      <Text className="text-xl font-extrabold text-ink">À propos</Text>
      <Text className="text-base leading-6 text-ink">{bio}</Text>
    </View>
  );
}

function RoleNote({ canPublish }: { canPublish: boolean }) {
  if (canPublish) return null;
  return (
    <View className="mx-4 mt-4 rounded-[14px] bg-warm-soft p-3">
      <Text className="text-base text-ink">
        La publication de vidéos et de textes est désactivée pour ce rôle.
      </Text>
    </View>
  );
}
