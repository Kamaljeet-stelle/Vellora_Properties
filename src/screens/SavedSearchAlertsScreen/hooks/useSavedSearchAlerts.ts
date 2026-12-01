import { useCallback, useState } from 'react';
import { appAlert, showApiError } from '../../../components';
import { useAsyncData } from '../../../hooks';
import {
  deleteSavedSearchRowService,
  fetchSavedSearchRowsService,
  updateSavedSearchRowService,
} from '../../../services/buyer.services';
import type { AccountSavedSearch } from '../../../types';
import { replaceSearch } from '../data';

/** Saved-search rows with optimistic alert/pause/delete changes. */
export function useSavedSearchAlerts() {
  const { data, setData, loading, refreshing, error, refresh } = useAsyncData(
    fetchSavedSearchRowsService,
  );
  const [busyId, setBusyId] = useState<string | null>(null);

  const update = useCallback(
    async (
      search: AccountSavedSearch,
      next: AccountSavedSearch,
      patch: { alertFrequency?: string; isActive?: boolean },
    ) => {
      setBusyId(search.id);
      setData(d => d && { ...d, searches: replaceSearch(d.searches, next) });
      try {
        await updateSavedSearchRowService(search.id, patch);
      } catch (e) {
        setData(
          d => d && { ...d, searches: replaceSearch(d.searches, search) },
        );
        showApiError(e, 'Please try again.', 'Unable to update alerts');
      } finally {
        setBusyId(null);
      }
    },
    [setData],
  );

  const setFrequency = useCallback(
    (search: AccountSavedSearch, alertFrequency: string) => {
      if (alertFrequency === search.alertFrequency) {
        return;
      }
      const label =
        data?.frequencies.find(f => f.value === alertFrequency)?.label ??
        alertFrequency;
      update(
        search,
        { ...search, alertFrequency, alertLabel: label },
        { alertFrequency },
      );
    },
    [data?.frequencies, update],
  );

  const toggleActive = useCallback(
    (search: AccountSavedSearch) =>
      update(
        search,
        { ...search, isActive: !search.isActive },
        { isActive: !search.isActive },
      ),
    [update],
  );

  const remove = useCallback(
    async (search: AccountSavedSearch) => {
      const index = data?.searches.findIndex(s => s.id === search.id) ?? -1;
      setBusyId(search.id);
      setData(
        d => d && { ...d, searches: d.searches.filter(s => s.id !== search.id) },
      );
      try {
        await deleteSavedSearchRowService(search.id);
      } catch (e) {
        setData(d => {
          if (!d) {
            return d;
          }
          const searches = [...d.searches];
          searches.splice(Math.max(index, 0), 0, search);
          return { ...d, searches };
        });
        showApiError(e, 'Please try again.', 'Unable to delete search');
      } finally {
        setBusyId(null);
      }
    },
    [data?.searches, setData],
  );

  const confirmRemove = useCallback(
    (search: AccountSavedSearch) =>
      appAlert('Delete this search?', `"${search.name}" and its alerts will be removed.`, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => remove(search) },
      ]),
    [remove],
  );

  return {
    searches: data?.searches ?? [],
    frequencies: data?.frequencies ?? [],
    limit: data?.limit ?? 25,
    loading: loading && !data,
    refreshing,
    error: data ? null : error,
    refresh,
    busyId,
    setFrequency,
    toggleActive,
    confirmRemove,
  };
}
