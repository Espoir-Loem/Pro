export type FeedSoundId = "rnb" | "eyesInThePuddle" | "iDo" | "deepTechno";

export type FeedSound = { id: FeedSoundId; title: string; artist: string; source: number };

export type ViewableToken = { key: string; isViewable: boolean };

export type VolumeAtStep = (step: number) => number;
