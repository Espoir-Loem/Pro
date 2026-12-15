import { act } from "react";
import { expect, it } from "vitest";
import { useEvents } from "../../src/shared/hooks/useEvents";
import type { EventInput } from "../../src/shared/types";
import { renderHook } from "./renderHook";

it("publie un événement à venir au nom de l'organisateur", testPublish);
it("refuse un événement déjà passé", testRefused);

const input: EventInput = {
  title: "Portes ouvertes",
  trade: "Menuiserie",
  place: "Brazzaville",
  date: "20/12/2099",
  time: "18:30",
  cover: "coffee",
};

function testPublish() {
  const hooks = renderHook(() => useEvents("Atelier Kongo"));
  const before = hooks.value.events.length;
  act(() => {
    expect(hooks.value.publishEvent(input)).toBe(true);
  });
  expect(hooks.value.events).toHaveLength(before + 1);
  expect(hooks.value.events.at(-1)).toMatchObject({ host: "Atelier Kongo", attendees: 0 });
}

function testRefused() {
  const hooks = renderHook(() => useEvents("Atelier Kongo"));
  act(() => {
    expect(hooks.value.publishEvent({ ...input, date: "20/12/2001" })).toBe(false);
  });
}
