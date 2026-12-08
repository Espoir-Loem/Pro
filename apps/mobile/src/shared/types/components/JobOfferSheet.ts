import type { JobOffer } from "../index";

export type Props = { offer: JobOffer | null; pageName: string; onClose: () => void };
