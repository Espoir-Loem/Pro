import { expect, it } from "vitest";
import { attendeeLabel, eventDateParts } from "../src/shared/utils/eventCard";

it("découpe la date en jour, mois, jour de semaine et heure", testDateParts);
it("renvoie des parts vides pour une date invalide", testInvalidDate);
it("accorde le nombre de participants", testAttendees);

function testDateParts() {
  expect(eventDateParts("2026-12-18T10:00:00")).toEqual({
    day: "18",
    month: "DÉC",
    weekday: "Vendredi",
    time: "10h00",
  });
  expect(eventDateParts("2027-01-09T08:30:00").month).toBe("JANV");
}

function testInvalidDate() {
  expect(eventDateParts("bientôt")).toEqual({ day: "", month: "", weekday: "", time: "" });
}

function testAttendees() {
  expect(attendeeLabel(0)).toBe("Soyez le premier à participer");
  expect(attendeeLabel(1)).toBe("1 participant");
  expect(attendeeLabel(24)).toBe("24 participants");
}
