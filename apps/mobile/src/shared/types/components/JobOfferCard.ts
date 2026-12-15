import type { JobOffer } from "../index";

export type Props = { offer: JobOffer; pageName: string; onPress: () => void };

export type Toggle = { value: boolean; toggle: () => void };

export type OfferPanelProps = { offer: JobOffer; saved: Toggle };

export type OfferFooterProps = { offer: JobOffer; pageName: string };
