import { useCallback, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { appendPage } from "../utils/feedPagination";
import type { Video } from "../types";

type SetItems = Dispatch<SetStateAction<Video[]>>;

export function useInfiniteFeed(source: Video[]) {
  const [items, setItems] = useState(source);
  const loadMore = useFeedPager(source, setItems);
  return { items, hasMore: source.length > 0, loadMore };
}

function useFeedPager(source: Video[], setItems: SetItems) {
  const loadingRef = useRef(false);
  return useCallback(() => {
    if (loadingRef.current || source.length === 0) return;
    loadingRef.current = true;
    setItems((current) => appendPage(source, current));
    loadingRef.current = false;
  }, [setItems, source]);
}
