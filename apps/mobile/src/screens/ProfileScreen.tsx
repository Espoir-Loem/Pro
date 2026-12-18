import { useState } from "react";
import { Text, View } from "react-native";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { accountKindLabel, accountStats, roleLabels } from "../shared/utils/accounts";
import { AccountFormSheet } from "../shared/components/AccountFormSheet";
import type { AccountFormMode } from "../shared/types/components/AccountFormSheet";
import { AccountSwitcher } from "../shared/components/AccountSwitcher";
import { MascotEditor } from "../shared/components/MascotEditor";
import { ExperienceList } from "../shared/components/ExperienceList";
import { ProfileHero } from "../shared/components/ProfileHero";
import { ProfileContentTabs } from "../shared/components/ProfileContentTabs";
import { portfolioOf } from "../shared/utils/portfolio";
import { RoleEditor } from "../shared/components/RoleEditor";
import { TextPostList } from "../shared/components/TextPostList";
import { useApp } from "../shared/hooks/useApp";
import type { AccountsState } from "../shared/types/hooks/useAccounts";
import type { Account, AccountInput, Stat } from "../shared/types";
import type { BodyProps, FormProps } from "../shared/types/screens/ProfileScreen";

export function ProfileScreen() {
  const { accounts: state, social } = useApp();
  const [formMode, setFormMode] = useState<AccountFormMode | null>(null);
  return (
    <ScreenScroll padded={false} headerPadding={false}>
      <ProfileBody state={state} social={social} onCreate={setFormMode} />
      <ProfileForm mode={formMode} state={state} onClose={() => setFormMode(null)} />
    </ScreenScroll>
  );
}

function ProfileBody({ state, social, onCreate }: BodyProps) {
  const account = state.activeAccount;
  const portfolio = portfolioOf(account.id);
  return (
    <>
      <ProfileHero account={account} portfolio={portfolio} roleLabel={roleLabel(account)} />
      <StatsRow stats={accountStats(account, state.activePosts.length)} />
      <ProfileContentTabs
        account={account}
        videos={social.videos.filter((video) => video.author === account.name)}
        posts={state.activePosts.filter((post) => post.accountId === account.id)}
        jobs={state.jobs.offers.filter((offer) => offer.accountId === account.id)}
        works={portfolio.works}
      />
      <ExperienceList experiences={portfolio.experiences} />
      <SectionTitle label="Comptes et rôles" />
      <AccountSwitcher {...switcherProps(state, onCreate)} />
      <ProfilePanels state={state} />
    </>
  );
}

function roleLabel(account: Account) {
  return accountKindLabel(account) + " · " + roleLabels[account.role];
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

function SectionTitle({ label }: { label: string }) {
  return <Text className="mx-4 mt-8 mb-1 text-xl font-extrabold text-ink">{label}</Text>;
}

function switcherProps(state: AccountsState, onCreate: (mode: AccountFormMode) => void) {
  return {
    accounts: state.accounts,
    activeId: state.activeAccount.id,
    canCreatePage: true,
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
    organizations: [],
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

function ProfilePanels({ state }: { state: AccountsState }) {
  return (
    <>
      <RoleEditor
        account={state.activeAccount}
        canManage={true}
        onChange={(role) => state.changeRole(state.activeAccount.id, role)}
      />
      <MascotEditor
        value={state.activeAccount.mascot}
        onChange={(animal) => state.changeMascot(state.activeAccount.id, animal)}
      />
      <TextPostList posts={state.activePosts} />
    </>
  );
}
