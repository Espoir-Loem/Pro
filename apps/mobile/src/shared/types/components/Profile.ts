import type {
  Account,
  AnimalKind,
  Experience,
  JobOffer,
  Portfolio,
  PortfolioWork,
  TextPost,
  Video,
} from "../index";

export type ProfileHeroProps = { account: Account; portfolio: Portfolio; roleLabel: string };

export type PortfolioGridProps = { works: PortfolioWork[] };

export type ExperienceListProps = { experiences: Experience[] };

export type ExperienceRowProps = { experience: Experience };

export type HeroDetailsProps = { account: Account; headline: string };

/** Tabs of the profile content, as the TikTok profile tabs but for Pro content. */
export type ProfileTabKey = "portfolio" | "videos" | "posts" | "jobs";

export type ProfileTab = { key: ProfileTabKey; label: string };

export type ProfileContentTabsProps = {
  account: Account;
  videos: Video[];
  posts: TextPost[];
  jobs: JobOffer[];
  works: PortfolioWork[];
};

export type ProfileTabButtonProps = { tab: ProfileTab; active: boolean; onPress: () => void };

export type ProfileVideoGridProps = {
  videos: Video[];
  author: string;
  mascot: AnimalKind | null;
};
