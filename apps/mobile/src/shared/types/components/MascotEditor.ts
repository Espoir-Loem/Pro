import type { AnimalKind } from "../index";

export type Props = {
  value: AnimalKind | null;
  onChange: (animal: AnimalKind) => void;
};
