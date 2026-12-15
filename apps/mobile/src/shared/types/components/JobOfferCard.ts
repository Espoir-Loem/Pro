import type { JobOffer } from "../index";
import type { SymbolName } from "./AppIcon";

export type Props = { offer: JobOffer; pageName: string; onPress: () => void };

export type OfferFactProps = { icon: SymbolName; label: string };
