import type { AnimalKind } from "../index";

export type Props = {
  seed: string;
  animal?: AnimalKind | null | undefined;
  size?: number;
};
