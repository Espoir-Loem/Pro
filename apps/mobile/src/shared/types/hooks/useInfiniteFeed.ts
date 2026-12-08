import type { Dispatch, SetStateAction } from "react";
import type { Video } from "../index";

export type SetItems = Dispatch<SetStateAction<Video[]>>;

export type InfiniteFeed = { items: Video[]; hasMore: boolean; loadMore: () => void };
