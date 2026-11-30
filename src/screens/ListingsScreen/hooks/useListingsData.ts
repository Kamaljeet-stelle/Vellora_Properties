import { useCallback, useRef, useState } from 'react';
import { useAsyncData } from '../../../hooks';
import {
  fetchPropertiesService,
  fetchPropertyPageService,
} from '../../../services/property.services';
import type {
  Paginated,
  Property,
  PropertyFilters,
  SortOption,
} from '../../../types';

export type ListingsData = Paginated<Property> & { suggestions: Property[] };

const SUGGESTION_COUNT = 4;
/** Some filters run on the device, so a page can shrink; read ahead a bit. */
const MIN_BATCH = 8;
const MAX_PAGES_PER_BATCH = 4;

/** Loads pages from `page` until there are MIN_BATCH items or no more pages. */
async function loadBatch(
  filters: PropertyFilters,
  sort: SortOption,
  page: number,
): Promise<Paginated<Property>> {
  let result = await fetchPropertyPageService(filters, sort, page);
  let items = result.items;
  let fetched = 1;
  while (
    items.length < MIN_BATCH &&
    result.page < result.lastPage &&
    fetched < MAX_PAGES_PER_BATCH
  ) {
    result = await fetchPropertyPageService(filters, sort, result.page + 1);
    items = [...items, ...result.items];
    fetched += 1;
  }
  return { ...result, items };
}

/**
 * Paged results (24 per API page). When nothing matches, also loads
 * "You Might Also Like". `loadMore` appends the next page.
 */
export function useListingsData(filters: PropertyFilters, sort: SortOption) {
  const key = `${JSON.stringify(filters)}|${sort}`;
  const keyRef = useRef(key);
  keyRef.current = key;
  const [loadingMore, setLoadingMore] = useState(false);

  const result = useAsyncData<ListingsData>(async () => {
    const first = await loadBatch(filters, sort, 1);
    if (first.items.length) {
      return { ...first, suggestions: [] };
    }
    const latest = await fetchPropertiesService({}, 'newest');
    return { ...first, suggestions: latest.slice(0, SUGGESTION_COUNT) };
  }, key);
  const { data, setData } = result;

  const loadMore = useCallback(async () => {
    if (!data || loadingMore || data.page >= data.lastPage) {
      return;
    }
    const requestKey = keyRef.current;
    setLoadingMore(true);
    try {
      const next = await loadBatch(filters, sort, data.page + 1);
      if (requestKey !== keyRef.current) {
        return;
      }
      setData(prev => {
        if (!prev) {
          return prev;
        }
        const seen = new Set(prev.items.map(p => p.id));
        return {
          ...prev,
          items: [...prev.items, ...next.items.filter(p => !seen.has(p.id))],
          page: next.page,
          lastPage: next.lastPage,
        };
      });
    } catch (e) {
      // Paging is retried on the next scroll to the end.
      console.warn('Could not load more listings', e);
    } finally {
      setLoadingMore(false);
    }
  }, [data, loadingMore, filters, sort, setData]);

  return { ...result, loadingMore, loadMore };
}
