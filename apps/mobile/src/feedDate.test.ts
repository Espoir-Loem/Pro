import { expect, it } from "vitest";
import { formatCityAndDate, formatFeedDate } from "./feedDate";

const now = new Date(2026, 11, 11, 14, 35);

it("affiche l'heure quand la publication est aujourd'hui", testToday);
it("affiche hier avec l'heure", testYesterday);
it("affiche le jour et l'heure dans la semaine", testCurrentWeek);
it("affiche une date courte dans l'année", testShortDate);
it("accepte le 12 novembre 2026", testNovemberTwelfth);
it("affiche l'année hors année courante", testPreviousYear);
it("masque une date invalide", testInvalid);
it("affiche la ville et la date avec un séparateur |", testCityAndDate);
it("affiche la ville seule quand la date est invalide", testCityWithoutDate);

function testToday() {
  expect(formatFeedDate("2026-12-11T14:35:00", now)).toBe("14:35");
  expect(formatFeedDate("2026-12-11T09:00:00", now)).toBe("09:00");
}

function testYesterday() {
  expect(formatFeedDate("2026-12-10T18:20:00", now)).toBe("Hier 18:20");
}

function testCurrentWeek() {
  expect(formatFeedDate("2026-12-07T10:05:00", now)).toBe("Lundi 10:05");
}

function testShortDate() {
  expect(formatFeedDate("2026-12-04T10:05:00", now)).toBe("4 déc.");
}

function testNovemberTwelfth() {
  expect(formatFeedDate("2026-11-12T09:00:00", now)).toBe("12 nov.");
}

function testPreviousYear() {
  expect(formatFeedDate("2025-11-12T09:00:00", now)).toBe("12 nov. 2025");
}

function testInvalid() {
  expect(formatFeedDate("invalide", now)).toBe("");
}

function testCityAndDate() {
  expect(formatCityAndDate("Brazzaville", "2026-12-11T14:35:00", now)).toBe("Brazzaville | 14:35");
}

function testCityWithoutDate() {
  expect(formatCityAndDate("Brazzaville", "invalide", now)).toBe("Brazzaville");
}
