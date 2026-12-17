import { expect, it } from "vitest";
import {
  attendeeSeeds,
  cardMinHeight,
  dateChipLabel,
  eventDateParts,
  eventTint,
  shareMessage,
} from "../src/shared/utils/eventCard";

it("découpe la date en jour, mois, jour de semaine et heure", testDateParts);
it("renvoie des parts vides pour une date invalide", testInvalidDate);
it("empile au plus trois avatars de participants", testSeeds);
it("écrit le texte de partage d'un événement", testShareMessage);
it("attribue toujours la même teinte à un événement", testStableTint);
it("donne à la carte au moins 60 % de l'écran", testMinHeight);

function testDateParts() {
  expect(eventDateParts("2026-12-18T10:00:00")).toEqual({
    day: "18",
    month: "DÉC",
    weekday: "Vendredi",
    time: "10h00",
  });
  expect(eventDateParts("2027-01-09T08:30:00").month).toBe("JANV");
  expect(dateChipLabel(eventDateParts("2026-12-18T10:00:00"))).toBe("18 DÉC | 10h00");
}

function testInvalidDate() {
  expect(eventDateParts("bientôt")).toEqual({ day: "", month: "", weekday: "", time: "" });
}

function testSeeds() {
  const event = { id: "e1", host: "Pro", place: "Brazzaville" };
  expect(attendeeSeeds(event, 0)).toEqual([]);
  expect(attendeeSeeds(event, 2)).toEqual(["Pro", "Brazzaville"]);
  expect(attendeeSeeds(event, 17)).toEqual(["Pro", "Brazzaville", "e1"]);
}

function testShareMessage() {
  const event = { title: "Forum", place: "Brazzaville", startsAt: "2026-12-18T10:00:00" };
  expect(shareMessage(event)).toBe("Forum · Brazzaville · 18 DÉC | 10h00");
}

function testStableTint() {
  expect(eventTint("e1")).toBe(eventTint("e1"));
  expect(eventTint("e1")).toMatch(/^#[0-9A-F]{6}$/);
}

function testMinHeight() {
  expect(cardMinHeight(1000)).toBe(600);
  expect(cardMinHeight(0)).toBe(0);
}
