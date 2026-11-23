import { useAsyncData } from '../../../hooks';
import {
  fetchAgentService,
  getAgentSync,
} from '../../../services/catalog.services';
import { fetchPropertyService } from '../../../services/property.services';
import type { Agent, Property } from '../../../types';

/** Agent (with a synchronous first value) and the optional property. */
export function useEnquiryTarget(agentId: string, propertyId?: string) {
  const { data: fetchedAgent } = useAsyncData<Agent | null>(
    () => fetchAgentService(agentId),
    agentId,
  );
  const { data: property } = useAsyncData<Property | null>(
    () =>
      propertyId ? fetchPropertyService(propertyId) : Promise.resolve(null),
    propertyId ?? '',
  );
  const agent = fetchedAgent ?? getAgentSync(agentId) ?? null;
  return { agent, property: property ?? null };
}
