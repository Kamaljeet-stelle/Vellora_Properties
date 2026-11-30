import { useCallback, useMemo } from 'react';
import {
  useAsyncData,
  useContactAgent,
  useSavedProperties,
} from '../../../hooks';
import type { ContactChannel } from '../../../hooks/useContactAgent';
import { appAlert } from '../../../components';
import { deleteSavedSearchService } from '../../../services/account.services';
import { getApiErrorMessage } from '../../../services/apiError';
import { getAgentSync } from '../../../services/catalog.services';
import { fetchPropertiesByIdsService } from '../../../services/property.services';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  clearSavedProperties,
  clearSavedSearches,
  removeSavedSearch,
} from '../../../store/slices/savedSlice';
import type { Property } from '../../../types';
import { pickByIds } from '../data';

export function useSavedData() {
  const dispatch = useAppDispatch();
  const { savedIds, toggle } = useSavedProperties();
  const searches = useAppSelector(state => state.saved.searches);
  const contactAgent = useContactAgent();
  const { data, loading, refreshing, refresh } = useAsyncData(
    () => fetchPropertiesByIdsService(savedIds),
    savedIds.join(','),
  );

  const properties = useMemo(
    () => pickByIds(data ?? [], savedIds),
    [data, savedIds],
  );

  const contact = useCallback(
    (channel: ContactChannel, property: Property) => {
      const agent = getAgentSync(property.agentId);
      if (agent) {
        contactAgent(channel, agent, property);
      }
    },
    [contactAgent],
  );

  const removeSearch = useCallback(
    async (id: string) => {
      try {
        await deleteSavedSearchService(id);
        dispatch(removeSavedSearch(id));
      } catch (e) {
        appAlert(
          'Unable to delete search',
          getApiErrorMessage(e, 'Please try again.'),
        );
      }
    },
    [dispatch],
  );
  const clearProperties = useCallback(
    () => dispatch(clearSavedProperties()),
    [dispatch],
  );
  const clearSearches = useCallback(
    () => dispatch(clearSavedSearches()),
    [dispatch],
  );

  return {
    savedIds,
    properties,
    searches,
    // Only the first load shows a loader; later id changes update in place.
    loading: loading && !data && savedIds.length > 0,
    refreshing,
    refresh,
    toggle,
    contact,
    removeSearch,
    clearProperties,
    clearSearches,
  };
}
