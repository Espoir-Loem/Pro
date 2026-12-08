import type { Props } from "../types/components/Avatar";
import { mascotOf } from "../utils/mascot";
import { Mascot } from "./Mascot";

export function Avatar({ seed, animal, size = 40 }: Props) {
  const mascot = mascotOf(seed, animal);
  return <Mascot animal={mascot.animal} background={mascot.background} size={size} />;
}
