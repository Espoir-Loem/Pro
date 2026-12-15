import { Text, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { CompanyFeed } from "../shared/components/CompanyFeed";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { useApp } from "../shared/hooks/useApp";
import {
  companyAccount,
  companyItems,
  companyStats,
  offersOf,
} from "../shared/utils/companyProfile";
import { personVideos } from "../shared/utils/personProfile";
import type { Account, Stat } from "../shared/types";
import type { CompanyProfileProps } from "../shared/types/screens/CompanyScreen";
import { SquircleView } from "../shared/components/SquircleView";
import { colors } from "../shared/utils/theme";

export function CompanyScreen({ name }: CompanyProfileProps) {
  const { accounts, social } = useApp();
  const account = companyAccount(accounts.accounts, name);
  if (account === null) return <UnknownCompany name={name} />;
  const videos = personVideos(social.videos, name);
  const posts = accounts.postsFor(account.id);
  const offers = offersOf(accounts.jobs.offers, account.id);
  const count = videos.length + posts.length + offers.length;
  return (
    <ScreenScroll>
      <Identity account={account} />
      <StatsRow stats={companyStats(account, count)} />
      <CompanyFeed items={companyItems(videos, posts, offers)} />
    </ScreenScroll>
  );
}

function Identity({ account }: { account: Account }) {
  return (
    <View className="mt-3 items-center gap-1">
      <Avatar seed={account.name} animal={account.mascot} size={72} />
      <Text className="text-2xl font-extrabold text-ink">{account.name}</Text>
      <Text className="text-sm font-extrabold tracking-[0.6px] text-accent-ink uppercase">
        Page entreprise
      </Text>
      <Text className="text-base text-muted">
        {account.trade}, {account.city}
      </Text>
      <Text className="mt-1 text-center text-base text-muted">{account.bio}</Text>
    </View>
  );
}

function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <SquircleView
      radius={14}
      fill={colors.surface}
      stroke={colors.line}
      className="mt-4 flex-row py-3"
    >
      {stats.map((stat) => (
        <StatCell key={stat.label} stat={stat} />
      ))}
    </SquircleView>
  );
}

function StatCell({ stat }: { stat: Stat }) {
  return (
    <View className="flex-1 items-center gap-[2px]">
      <Text className="text-xl font-extrabold text-ink">{stat.value}</Text>
      <Text className="text-sm tracking-[0.6px] text-muted uppercase">{stat.label}</Text>
    </View>
  );
}

function UnknownCompany({ name }: { name: string }) {
  return (
    <ScreenScroll>
      <Text className="mt-3 text-2xl font-extrabold text-ink">{name}</Text>
      <Text className="mt-2 text-base text-muted">Cette page entreprise n'existe pas.</Text>
    </ScreenScroll>
  );
}
