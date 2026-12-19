/** Player that joins the app-wide exclusive set: a feed sound, a voice note, or a video playing its own sound. */
export type ExclusivePlayer = { play: () => void; pause: () => void };
