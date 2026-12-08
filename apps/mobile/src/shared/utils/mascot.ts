import type { Account, AnimalKind, Mascot } from "../types";

export const animalOptions: AnimalKind[] = [
  "chat",
  "renard",
  "hibou",
  "panda",
  "grenouille",
  "pieuvre",
];

export const animalLabels: Record<AnimalKind, string> = {
  chat: "Chat",
  renard: "Renard",
  hibou: "Hibou",
  panda: "Panda",
  grenouille: "Grenouille",
  pieuvre: "Pieuvre",
};

const backgrounds: Record<AnimalKind, string> = {
  chat: "#F3E4DB",
  renard: "#FBE7D8",
  hibou: "#E2EFE9",
  panda: "#EDEDED",
  grenouille: "#E4F0DC",
  pieuvre: "#E6E4F4",
};

export function mascotOf(seed: string, chosen?: AnimalKind | null): Mascot {
  const animal = chosen ?? animalOptions[hash(seed) % animalOptions.length] ?? "renard";
  return { animal, background: backgrounds[animal] };
}

export function nextMascot(accounts: Account[]): AnimalKind {
  const used = accounts.filter(isOrganization).map((account) => account.mascot);
  const free = animalOptions.find((animal) => !used.includes(animal));
  return free ?? animalOptions[accounts.length % animalOptions.length] ?? "renard";
}

function isOrganization(account: Account): boolean {
  return account.kind === "organization";
}

function hash(value: string): number {
  let total = 0;
  for (const letter of value) total = (total * 31 + letter.charCodeAt(0)) % 100003;
  return total;
}
