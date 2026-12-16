import type { TextPost } from "../index";

/** Full-screen feed page of a post, with its author already resolved. */
export type PostFeedCardProps = { post: TextPost; author: string; height: number };
