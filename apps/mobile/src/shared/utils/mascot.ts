import type { AnimalKind, Mascot } from "../types";

const animals: AnimalKind[] = ["chat", "renard", "hibou", "panda", "grenouille", "pieuvre"];

const backgrounds: Record<AnimalKind, string> = {
  chat: "#F3E4DB",
  renard: "#FBE7D8",
  hibou: "#E2EFE9",
  panda: "#EDEDED",
  grenouille: "#E4F0DC",
  pieuvre: "#E6E4F4",
};

export function mascotOf(seed: string): Mascot {
  const animal = animals[hash(seed) % animals.length] ?? "chat";
  return { animal, background: backgrounds[animal] };
}

function hash(value: string): number {
  let total = 0;
  for (const letter of value) total = (total * 31 + letter.charCodeAt(0)) % 100003;
  return total;
}
