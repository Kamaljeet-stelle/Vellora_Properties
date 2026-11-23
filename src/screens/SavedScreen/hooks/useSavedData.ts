import { useCallback, useMemo } from 'react';
import {
  useAsyncData,
  useContactAgent,
  useSavedProperties,
} from '../../../hooks';
import type { ContactChannel } from '../../../hooks/useContactAgent';
import { getAgentSync } from '../../../services/catalog.services';
import { fetchPropertiesService } from '../../../services/property.services';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  clearSavedProperties,
  clearSavedSearches,
  removeSavedSearch,
} from '../../../store/slices/savedSlice';
import type { Property } from '../../../types';
import { pickByIds } from '../data';

const loadAll = () => fetchPropertiesService();

export function useSavedData() {
  const dispatch = useAppDispatch();
  const { savedIds, toggle } = useSavedProperties();
  const searches = useAppSelector(state => state.saved.searches);
  const contactAgent = useContactAgent();
  const { data, loading, refreshing, refresh } = useAsyncData(loadAll);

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
    (id: string) => dispatch(removeSavedSearch(id)),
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
    loading: loading && savedIds.length > 0,
    refreshing,
    refresh,
    toggle,
    contact,
    removeSearch,
    clearProperties,
    clearSearches,
  };
}
