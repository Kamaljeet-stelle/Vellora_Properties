import { useCallback, useEffect, useRef, useState } from 'react';
import { showApiError } from '../../../components';
import { getApiErrorMessage } from '../../../services/apiError';
import {
  deleteAccountNotificationService,
  fetchAccountNotificationsService,
  readAccountNotificationService,
  readAllAccountNotificationsService,
} from '../../../services/buyer.services';
import { useAppDispatch } from '../../../store/hooks';
import { markNotificationsRead } from '../../../store/slices/appSlice';
import type { AccountNotification } from '../../../types';

export type AlertFilter = 'all' | 'unread';
type Mode = 'initial' | 'refresh' | 'more';

const withRead =
  (id: string, read: boolean) => (list: AccountNotification[]) =>
    list.map(n => (n.id === id ? { ...n, read } : n));

/**
 * Account alerts (welvorra.com /buyer/notifications, same API for owners):
 * paged list, unread count, read / read-all / delete with optimistic updates.
 */
export function useAccountAlerts(filter: AlertFilter) {
  const dispatch = useAppDispatch();
  const [items, setItems] = useState<AccountNotification[]>([]);
  const [unread, setUnread] = useState(0);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  const load = useCallback(
    async (nextPage: number, mode: Mode) => {
      const id = ++requestId.current;
      if (mode === 'initial') {
        setLoading(true);
      } else if (mode === 'refresh') {
        setRefreshing(true);
      } else {
        setLoadingMore(true);
      }
      try {
        const res = await fetchAccountNotificationsService(filter, nextPage);
        if (id !== requestId.current) {
          return;
        }
        setItems(prev => {
          if (nextPage === 1) {
            return res.items;
          }
          const seen = new Set(prev.map(n => n.id));
          return [...prev, ...res.items.filter(n => !seen.has(n.id))];
        });
        setUnread(res.unread);
        setPage(res.page);
        setLastPage(res.lastPage);
        setError(null);
      } catch (e) {
        if (id !== requestId.current) {
          return;
        }
        if (mode === 'more') {
          showApiError(e, 'Please try again.', 'Unable to load more alerts');
        } else {
          setError(getApiErrorMessage(e, 'Unable to load your alerts.'));
        }
      } finally {
        if (id === requestId.current) {
          setLoading(false);
          setRefreshing(false);
          setLoadingMore(false);
        }
      }
    },
    [filter],
  );

  useEffect(() => {
    setItems([]);
    load(1, 'initial');
  }, [load]);

  const refresh = useCallback(() => load(1, 'refresh'), [load]);
  const loadMore = useCallback(() => {
    if (!loading && !refreshing && !loadingMore && page < lastPage) {
      load(page + 1, 'more');
    }
  }, [lastPage, load, loading, loadingMore, page, refreshing]);

  const markRead = useCallback(
    async (item: AccountNotification) => {
      if (item.read) {
        return;
      }
      setItems(withRead(item.id, true));
      setUnread(u => Math.max(0, u - 1));
      dispatch(markNotificationsRead([item.id]));
      try {
        await readAccountNotificationService(item.id);
      } catch (e) {
        setItems(withRead(item.id, false));
        setUnread(u => u + 1);
        showApiError(e, 'Please try again.', 'Unable to mark as read');
      }
    },
    [dispatch],
  );

  const markAllRead = useCallback(async () => {
    const before = items;
    const beforeUnread = unread;
    setItems(prev => prev.map(n => ({ ...n, read: true })));
    setUnread(0);
    dispatch(markNotificationsRead(before.map(n => n.id)));
    try {
      await readAllAccountNotificationsService();
    } catch (e) {
      setItems(before);
      setUnread(beforeUnread);
      showApiError(e, 'Please try again.', 'Unable to mark all as read');
    }
  }, [dispatch, items, unread]);

  const remove = useCallback(
    async (item: AccountNotification) => {
    const index = items.findIndex(n => n.id === item.id);
    setItems(prev => prev.filter(n => n.id !== item.id));
    if (!item.read) {
      setUnread(u => Math.max(0, u - 1));
    }
    try {
      await deleteAccountNotificationService(item.id);
    } catch (e) {
      setItems(prev => {
        const next = [...prev];
        next.splice(Math.max(index, 0), 0, item);
        return next;
      });
      if (!item.read) {
        setUnread(u => u + 1);
      }
      showApiError(e, 'Please try again.', 'Unable to delete alert');
    }
    },
    [items],
  );

  return {
    items,
    unread,
    loading: loading && items.length === 0,
    refreshing,
    loadingMore,
    error: items.length ? null : error,
    refresh,
    loadMore,
    markRead,
    markAllRead,
    remove,
  };
}
