import { expect, it } from "vitest";
import { personPath, personPlace, personVideos } from "../src/shared/utils/personProfile";
import type { Person, Video } from "../src/shared/types";

it("construit le chemin d'une personne", testPath);
it("filtre les vidéos d'une personne", testVideos);
it("déduit le lieu du profil", testPlace);

function testPath() {
  expect(personPath("Aline Mabiala")).toBe("/person/Aline%20Mabiala");
}

function testVideos() {
  const list = [video("Aline"), video("Serge")];
  expect(personVideos(list, "Aline").map((item) => item.id)).toEqual(["v-Aline"]);
}

function testPlace() {
  expect(personPlace(person(), [])).toBe("Menuiserie, Brazzaville");
  expect(personPlace(null, [video("Aline")])).toBe("Développement, Kinshasa");
  expect(personPlace(null, [])).toBe("");
}

function person(): Person {
  return {
    id: "p1",
    name: "Aline",
    initials: "AM",
    trade: "Menuiserie",
    city: "Brazzaville",
    note: "Note",
  };
}

function video(author: string): Video {
  return { id: "v-" + author, author, trade: "Développement", city: "Kinshasa" } as Video;
}
