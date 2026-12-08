import { expect, it } from "vitest";
import { videos } from "../src/shared/data";
import { feedScopes, organizationNames, scopeVideos } from "../src/shared/utils/feedScope";
import type { Account } from "../src/shared/types";

it("liste les trois portées du fil", testScopes);
it("garde toutes les vidéos en For you", testForYou);
it("filtre les vidéos des créateurs suivis", testFollowing);
it("filtre les vidéos des organisations", testCompany);
it("extrait les noms des pages d'organisation", testOrganizations);

function testScopes() {
  expect(feedScopes.map((scope) => scope.label)).toEqual(["Entreprise", "Suivi", "For you"]);
}

function testForYou() {
  expect(scopeVideos(videos, "for-you", [], [])).toBe(videos);
}

function testFollowing() {
  const author = required(videos[0]).author;
  const scoped = scopeVideos(videos, "following", [author], []);
  expect(scoped.length).toBeGreaterThan(0);
  expect(scoped.every((video) => video.author === author)).toBe(true);
}

function testCompany() {
  const author = required(videos[0]).author;
  expect(scopeVideos(videos, "company", [], [author]).length).toBeGreaterThan(0);
  expect(scopeVideos(videos, "company", [], ["Inconnue"])).toEqual([]);
}

function testOrganizations() {
  const organizations = organizationNames(accounts());
  expect(organizations).toContain("Atelier Kongo");
  expect(organizations.every((name) => typeof name === "string")).toBe(true);
}

function accounts(): Account[] {
  return [personal(), { ...personal(), id: "a-org", kind: "organization", name: "Atelier Kongo" }];
}

function personal(): Account {
  return {
    ...identity(),
    ...metrics(),
    ...counters(),
    role: "owner",
    organizationId: null,
    parentId: null,
  };
}

function identity() {
  return { id: "a-1", kind: "personal" as const, name: "Espoir", initials: "E" };
}

function metrics() {
  return { trade: "Projet", city: "Brazzaville", bio: "", verified: false };
}

function counters() {
  return { followers: "0", views: "0", videoCount: 0, mascot: null };
}

function required<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Valeur absente");
  return value;
}
