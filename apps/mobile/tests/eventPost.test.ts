import { expect, it } from "vitest";
import { checkEventInput, eventStart, makeEvent } from "../src/shared/utils/eventPost";
import type { EventInput } from "../src/shared/types";

it("lit une date JJ/MM/AAAA et une heure HH:MM", testStart);
it("refuse une date ou une heure impossible", testBadStart);
it("valide un événement complet et à venir", testCheck);
it("crée l'événement au nom de l'organisateur", testMake);

const now = new Date(2026, 11, 15, 10, 0);

const input: EventInput = {
  title: "Portes ouvertes de l'atelier",
  trade: "Menuiserie",
  place: "Brazzaville",
  date: "20/12/2026",
  time: "18:30",
  cover: "workspace-wood",
};

function testStart() {
  expect(eventStart("20/12/2026", "18:30")).toBe("2026-12-20T18:30:00");
  expect(eventStart(" 5/1/2027 ", "9:05")).toBe("2027-01-05T09:05:00");
}

function testBadStart() {
  expect(eventStart("31/02/2027", "10:00")).toBeNull();
  expect(eventStart("20/12/2026", "25:00")).toBeNull();
  expect(eventStart("demain", "10:00")).toBeNull();
}

function testCheck() {
  expect(checkEventInput(input, now)).toEqual({ ok: true, startsAt: "2026-12-20T18:30:00" });
  expect(checkEventInput({ ...input, title: "Ab" }, now)).toEqual({ ok: false, reason: "title" });
  expect(checkEventInput({ ...input, place: " " }, now)).toEqual({ ok: false, reason: "place" });
  expect(checkEventInput({ ...input, date: "10/12/2026" }, now)).toEqual({
    ok: false,
    reason: "past",
  });
}

function testMake() {
  const event = makeEvent(input, "2026-12-20T18:30:00", "Atelier Kongo", "e9");
  expect(event).toMatchObject({ id: "e9", host: "Atelier Kongo", attendees: 0 });
  expect(event).toMatchObject({
    title: input.title,
    place: "Brazzaville",
    cover: "workspace-wood",
  });
  expect(event.startsAt).toBe("2026-12-20T18:30:00");
}
