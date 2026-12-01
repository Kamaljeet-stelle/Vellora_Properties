import { useCallback, useEffect, useRef, useState } from 'react';
import { showToast } from '../components';
import { getApiErrorMessage } from '../services/apiError';
import type { PageList } from '../types';

type Mode = 'initial' | 'refresh' | 'more' | 'silent';

/**
 * Paginated website list (Laravel paginator) with load-more.
 * `meta` keeps the latest page response (status tabs, totals, options).
 * Changing `reloadKey` (serialized filters) starts again from page 1.
 */
export function usePagedList<P extends PageList<unknown>>(
  load: (page: number) => Promise<P>,
  reloadKey: string,
  fallbackError = 'Something went wrong. Please try again.',
) {
  const [meta, setMeta] = useState<P | null>(null);
  const [items, setItems] = useState<P['items']>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadRef = useRef(load);
  loadRef.current = load;
  const requestId = useRef(0);

  const run = useCallback(
    async (page: number, mode: Mode) => {
      const id = ++requestId.current;
      if (mode === 'refresh') {
        setRefreshing(true);
      } else if (mode === 'more') {
        setLoadingMore(true);
      }
      if (mode !== 'more') {
        setError(null);
      }
      try {
        const res = await loadRef.current(page);
        if (id !== requestId.current) {
          return;
        }
        setMeta(res);
        setItems(prev => (mode === 'more' ? [...prev, ...res.items] : res.items));
      } catch (e) {
        if (id === requestId.current) {
          const message = getApiErrorMessage(e, fallbackError);
          setError(message);
          if (mode !== 'initial') {
            showToast(message, { type: 'error' });
          }
        }
      } finally {
        if (id === requestId.current) {
          setLoading(false);
          setRefreshing(false);
          setLoadingMore(false);
        }
      }
    },
    [fallbackError],
  );

  useEffect(() => {
    setLoading(true);
    setItems([]);
    run(1, 'initial');
  }, [run, reloadKey]);

  const hasMore = !!meta && meta.page < meta.lastPage;

  const loadMore = useCallback(() => {
    if (meta && hasMore && !loadingMore && !loading && !refreshing) {
      run(meta.page + 1, 'more');
    }
  }, [hasMore, loading, loadingMore, meta, refreshing, run]);

  const refresh = useCallback(() => run(1, 'refresh'), [run]);
  /** Re-fetch page 1 without a spinner (after an action). */
  const reload = useCallback(() => run(1, 'silent'), [run]);

  return {
    meta,
    items,
    loading,
    refreshing,
    loadingMore,
    error,
    hasMore,
    loadMore,
    refresh,
    reload,
  };
}
