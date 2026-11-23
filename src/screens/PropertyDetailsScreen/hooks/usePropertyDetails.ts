import { useMemo } from 'react';
import { useAsyncData } from '../../../hooks';
import {
  fetchAgentService,
  getAgentSync,
} from '../../../services/catalog.services';
import {
  fetchPropertyService,
  fetchSimilarPropertiesService,
} from '../../../services/property.services';
import type { Agent, Property } from '../../../types';

/** Loads the property, its listing agent and similar properties. */
export function usePropertyDetails(propertyId: string) {
  const {
    data: property,
    loading,
    error,
    refresh,
  } = useAsyncData(() => fetchPropertyService(propertyId), propertyId);

  const agentId = property?.agentId ?? '';
  const { data: fetchedAgent } = useAsyncData<Agent | null>(
    () => (agentId ? fetchAgentService(agentId) : Promise.resolve(null)),
    agentId,
  );

  const { data: similar } = useAsyncData<Property[]>(
    () =>
      property ? fetchSimilarPropertiesService(property) : Promise.resolve([]),
    property?.id ?? '',
  );

  const agent = useMemo(
    () => fetchedAgent ?? (agentId ? getAgentSync(agentId) : undefined) ?? null,
    [fetchedAgent, agentId],
  );

  return {
    property,
    agent,
    similar: similar ?? [],
    loading,
    error,
    refresh,
  };
}
