import type { PlaceholderKey, TextPost } from "../index";

export type Props = { post: TextPost };

export type PhotosProps = { photos: PlaceholderKey[] };

export type PollProps = { post: TextPost; options: string[] };
