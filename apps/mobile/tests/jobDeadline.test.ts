import { expect, it } from "vitest";
import {
  deadlineDate,
  deadlineFromDays,
  deadlineLabel,
  deadlineOptions,
  deadlineTone,
} from "../src/shared/utils/jobDeadline";

const now = new Date(2026, 11, 15, 9, 0);

it("ne dit rien d'une échéance absente", () => {
  expect(deadlineLabel(undefined, now)).toBe("");
  expect(deadlineDate(undefined)).toBe("");
});

it("calcule une échéance à partir d'un nombre de jours", testFromDays);
it("annonce le temps restant avant la clôture", testLabel);
it("signale une clôture proche ou passée", testTone);
it("écrit la date d'échéance en clair", testDate);
it("propose trois durées de candidature", testOptions);

function testFromDays() {
  expect(deadlineFromDays(7, now)).toBe("2026-12-22");
  expect(deadlineFromDays(30, now)).toBe("2027-01-14");
}

function testLabel() {
  expect(deadlineLabel("2026-12-14", now)).toBe("Candidatures closes");
  expect(deadlineLabel("2026-12-15", now)).toBe("Jusqu'au 15 déc. 2026");
  expect(deadlineLabel("2026-12-16", now)).toBe("Jusqu'au 16 déc. 2026");
  expect(deadlineLabel("2026-12-20", now)).toBe("Jusqu'au 20 déc. 2026");
  expect(deadlineLabel("2027-01-09", now)).toBe("Jusqu'au 9 janv. 2027");
  expect(deadlineLabel("bientôt", now)).toBe("");
}

function testTone() {
  expect(deadlineTone("2026-12-14", now)).toBe("closed");
  expect(deadlineTone("2026-12-18", now)).toBe("urgent");
  expect(deadlineTone("2026-12-19", now)).toBe("open");
}

function testDate() {
  expect(deadlineDate("2026-12-22")).toBe("22 déc. 2026");
}

function testOptions() {
  expect(deadlineOptions.map((option) => option.days)).toEqual([7, 14, 30]);
}
