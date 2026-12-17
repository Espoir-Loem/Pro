import type { PhotoRef, TextPost } from "../index";

export type Props = { post: TextPost };

export type PhotosProps = { photos: PhotoRef[]; height?: number };

export type PollProps = { post: TextPost; options: string[] };
