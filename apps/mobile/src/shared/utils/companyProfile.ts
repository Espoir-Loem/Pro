import type { Account, CompanyItem, JobOffer, Stat, TextPost, Video } from "../types";

export function companyAccount(accounts: Account[], name: string): Account | null {
  const match = accounts.find(
    (account) => account.name === name && account.kind === "organization",
  );
  return match ?? null;
}

export function offersOf(offers: JobOffer[], accountId: string): JobOffer[] {
  return offers.filter((offer) => offer.accountId === accountId);
}

export function companyStats(account: Account, publications: number): Stat[] {
  return [
    { label: "Publications", value: String(publications) },
    { label: "Abonnés", value: account.followers },
    { label: "Vues", value: account.views },
  ];
}

export function companyItems(
  videos: Video[],
  posts: TextPost[],
  offers: JobOffer[],
): CompanyItem[] {
  return [...videoItems(videos), ...postItems(posts), ...offerItems(offers)];
}

function videoItems(videos: Video[]): CompanyItem[] {
  return videos.map((video) => ({ kind: "video", video }));
}

function postItems(posts: TextPost[]): CompanyItem[] {
  return posts.map((post) => ({ kind: "post", post }));
}

function offerItems(offers: JobOffer[]): CompanyItem[] {
  return offers.map((offer) => ({ kind: "offer", offer }));
}

export function profilePath(name: string, accounts: Account[]): string {
  const organization = accounts.some(
    (account) => account.name === name && account.kind === "organization",
  );
  const base = organization ? "/company/" : "/person/";
  return base + encodeURIComponent(name);
}
