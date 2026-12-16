import { expect, it } from "vitest";
import { authorOfPost, roleOfPost } from "../src/shared/utils/feedEntries";
import type { Account, TextPost } from "../src/shared/types";

it("nomme l'auteur d'un post par son compte", testAuthor);
it("garde un nom de repli sans compte connu", testFallback);
it("donne la fonction du compte, vide si inconnue", testRole);

const accounts = [
  { id: "a1", name: "Serge Menuiserie", trade: "Menuisier" },
  { id: "a2", name: "Atelier Pro", trade: "Service Informatique" },
] as Account[];

function testAuthor() {
  expect(authorOfPost({ accountId: "a2" } as TextPost, accounts)).toBe("Atelier Pro");
}

function testFallback() {
  expect(authorOfPost({ accountId: "inconnu" } as TextPost, accounts)).toBe("Pro");
}

function testRole() {
  expect(roleOfPost({ accountId: "a2" } as TextPost, accounts)).toBe("Service Informatique");
  expect(roleOfPost({ accountId: "inconnu" } as TextPost, accounts)).toBe("");
}
