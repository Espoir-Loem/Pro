import { expect, it } from "vitest";
import { authorOfPost } from "../src/shared/utils/feedEntries";
import type { Account, TextPost } from "../src/shared/types";

it("nomme l'auteur d'un post par son compte", testAuthor);
it("garde un nom de repli sans compte connu", testFallback);

const accounts = [
  { id: "a1", name: "Serge Menuiserie" },
  { id: "a2", name: "Atelier Pro" },
] as Account[];

function testAuthor() {
  expect(authorOfPost({ accountId: "a2" } as TextPost, accounts)).toBe("Atelier Pro");
}

function testFallback() {
  expect(authorOfPost({ accountId: "inconnu" } as TextPost, accounts)).toBe("Pro");
}
