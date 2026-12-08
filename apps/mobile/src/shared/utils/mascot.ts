import type { AnimalKind, Mascot } from "../types";

const brandAnimal: AnimalKind = "renard";

const backgrounds = ["#FBE7D8", "#E2EFE9", "#EDEDED", "#E4F0DC", "#E6E4F4"];

export function mascotOf(seed: string): Mascot {
  return { animal: brandAnimal, background: tintOf(seed) };
}

function tintOf(seed: string): string {
  return backgrounds[hash(seed) % backgrounds.length] ?? "#FBE7D8";
}

function hash(value: string): number {
  let total = 0;
  for (const letter of value) total = (total * 31 + letter.charCodeAt(0)) % 100003;
  return total;
}
