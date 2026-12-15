import { expect, it } from "vitest";
import { eventWhenLabel } from "../src/shared/utils/addEventFlow";
import { emptyAddDraft, stepReady } from "../src/shared/utils/addFlow";
import type { EventInput } from "../src/shared/types";

it("bloque l'étape de date tant qu'elle est invalide ou passée", testWhen);

const event: EventInput = {
  title: "Portes ouvertes",
  trade: "Menuiserie",
  place: "Brazzaville",
  date: "20/12/2099",
  time: "18:30",
  cover: "workspace-wood",
};

function testWhen() {
  const draft = { ...emptyAddDraft(), event };
  expect(stepReady("event", 0, draft)).toBe(true);
  expect(stepReady("event", 1, draft)).toBe(true);
  expect(stepReady("event", 1, { ...draft, event: { ...event, date: "20/12/2001" } })).toBe(false);
  expect(stepReady("event", 1, { ...draft, event: { ...event, time: "8h" } })).toBe(false);
}

it("lit la date et l'heure de l'événement", () => {
  expect(eventWhenLabel(event)).toBe("20 déc. 2099 à 18h30");
});
