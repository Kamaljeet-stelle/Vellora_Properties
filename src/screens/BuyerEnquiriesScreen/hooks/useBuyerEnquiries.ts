import { useCallback, useEffect, useRef, useState } from 'react';
import { showApiError } from '../../../components';
import { getApiErrorMessage } from '../../../services/apiError';
import { fetchBuyerEnquiriesService } from '../../../services/buyer.services';
import type { AccountEnquiry } from '../../../types';

type Mode = 'initial' | 'refresh' | 'more';

/** Enquiries list, one page at a time (infinite scroll). */
export function useBuyerEnquiries() {
  const [items, setItems] = useState<AccountEnquiry[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  const load = useCallback(async (nextPage: number, mode: Mode) => {
    const id = ++requestId.current;
    if (mode === 'refresh') {
      setRefreshing(true);
    } else if (mode === 'more') {
      setLoadingMore(true);
    }
    try {
      const res = await fetchBuyerEnquiriesService(nextPage);
      if (id !== requestId.current) {
        return;
      }
      setItems(prev => {
        if (nextPage === 1) {
          return res.items;
        }
        const seen = new Set(prev.map(e => e.id));
        return [...prev, ...res.items.filter(e => !seen.has(e.id))];
      });
      setPage(res.page);
      setLastPage(res.lastPage);
      setError(null);
    } catch (e) {
      if (id !== requestId.current) {
        return;
      }
      if (mode === 'more') {
        showApiError(e, 'Please try again.', 'Unable to load more enquiries');
      } else {
        setError(getApiErrorMessage(e, 'Unable to load your enquiries.'));
      }
    } finally {
      if (id === requestId.current) {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    }
  }, []);

  useEffect(() => {
    load(1, 'initial');
  }, [load]);

  const refresh = useCallback(() => load(1, 'refresh'), [load]);
  const loadMore = useCallback(() => {
    if (!loading && !refreshing && !loadingMore && page < lastPage) {
      load(page + 1, 'more');
    }
  }, [lastPage, load, loading, loadingMore, page, refreshing]);

  return {
    items,
    loading,
    refreshing,
    loadingMore,
    error: items.length ? null : error,
    refresh,
    loadMore,
  };
}
