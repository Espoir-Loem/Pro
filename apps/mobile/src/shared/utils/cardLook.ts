import { colors } from "./theme";
import { glowOf } from "./glow";

/** Soft background tints of cards. */
export const cardTints = [
  colors.accentSoft,
  colors.skySoft,
  colors.sandSoft,
  colors.lilacSoft,
  colors.warmSoft,
];

/** Stable tint of a card, derived from its id. */
export function cardTint(id: string): string {
  const sum = [...id].reduce((total, char) => total + char.charCodeAt(0), 0);
  return cardTints[sum % cardTints.length] ?? colors.accentSoft;
}

/** Background glow of a card: blobs in shades of its tint. */
export function cardGlow(id: string) {
  return glowOf(cardTint(id), id);
}
