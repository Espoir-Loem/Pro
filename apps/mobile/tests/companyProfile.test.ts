import { expect, it } from "vitest";
import {
  companyAccount,
  companyItems,
  companyStats,
  offersOf,
  profilePath,
} from "../src/shared/utils/companyProfile";
import type { Account, JobOffer, TextPost, Video } from "../src/shared/types";

it("ordonne vidéos, textes et offres", testItems);
it("filtre les offres d'une page", testOffers);
it("trouve une organisation par nom", testAccount);
it("route une personne ou une entreprise", testPath);
it("compte les publications de la page", testStats);

function testItems() {
  const items = companyItems([video()], [post()], [offer()]);
  expect(items.map((item) => item.kind)).toEqual(["video", "post", "offer"]);
}

function testOffers() {
  const offers = [offer(), { ...offer(), id: "j2", accountId: "a-2" }];
  expect(offersOf(offers, "a-1").map((item) => item.id)).toEqual(["j1"]);
}

function testAccount() {
  expect(companyAccount([organization()], "Atelier Kongo")?.id).toBe("a-org");
  expect(companyAccount([{ ...organization(), kind: "personal" }], "Atelier Kongo")).toBeNull();
}

function testPath() {
  expect(profilePath("Atelier Kongo", [organization()])).toBe("/company/Atelier%20Kongo");
  expect(profilePath("Aline", [organization()])).toBe("/person/Aline");
}

function testStats() {
  expect(companyStats(organization(), 3).map((stat) => stat.value)).toEqual(["3", "1204", "18930"]);
}

function video(): Video {
  return { id: "v1", caption: "Cap" } as Video;
}

function post(): TextPost {
  return { id: "t1", body: "Texte" } as TextPost;
}

function offer(): JobOffer {
  return { id: "j1", accountId: "a-1" } as JobOffer;
}

function organization(): Account {
  return {
    id: "a-org",
    kind: "organization",
    name: "Atelier Kongo",
    followers: "1204",
    views: "18930",
  } as Account;
}
