import type { Account, Experience, Portfolio, PortfolioWork } from "../index";

export type ProfileHeroProps = { account: Account; portfolio: Portfolio; roleLabel: string };

export type PortfolioGridProps = { works: PortfolioWork[] };

export type ExperienceListProps = { experiences: Experience[] };

export type ExperienceRowProps = { experience: Experience };

export type HeroDetailsProps = { account: Account; headline: string };
