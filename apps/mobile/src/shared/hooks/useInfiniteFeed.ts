import { useCallback, useRef, useState } from "react";
import { appendPage } from "../utils/feedPagination";
import type { Video } from "../types";
import type { SetItems, InfiniteFeed } from "../types/hooks/useInfiniteFeed";

export function useInfiniteFeed(source: Video[]): InfiniteFeed {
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
