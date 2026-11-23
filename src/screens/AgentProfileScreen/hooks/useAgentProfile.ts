import { useAsyncData } from '../../../hooks';
import {
  fetchAgentService,
  getAgentSync,
} from '../../../services/catalog.services';
import { fetchAgentPropertiesService } from '../../../services/property.services';
import type { Agent } from '../../../types';

/** Agent details (sync first value) plus their listings for sale. */
export function useAgentProfile(agentId: string) {
  const { data: fetchedAgent, loading: agentLoading } =
    useAsyncData<Agent | null>(() => fetchAgentService(agentId), agentId);
  const {
    data: properties,
    loading,
    refreshing,
    error,
    refresh,
  } = useAsyncData(() => fetchAgentPropertiesService(agentId), agentId);

  return {
    agent: fetchedAgent ?? getAgentSync(agentId) ?? null,
    agentLoading,
    properties: properties ?? [],
    loading,
    refreshing,
    error,
    refresh,
  };
}
