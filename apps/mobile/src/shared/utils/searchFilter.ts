import type { Person } from "../types";

export const allTrades = "Tous";

export function filterPeople(people: Person[], query: string, trade: string): Person[] {
  const needle = query.trim().toLowerCase();
  return people.filter((person) => matchesTrade(person, trade) && matchesQuery(person, needle));
}

function matchesTrade(person: Person, trade: string) {
  return trade === allTrades || person.trade === trade;
}

function matchesQuery(person: Person, needle: string) {
  if (needle.length === 0) return true;
  return searchableValues(person).some((value) => value.toLowerCase().includes(needle));
}

function searchableValues(person: Person) {
  return [person.name, person.trade, person.city, person.note];
}
