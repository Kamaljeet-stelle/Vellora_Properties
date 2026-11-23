import { API_ENDPOINTS, USE_MOCK_API } from '../constants/apiConstants';
import type { Property, PropertyFilters, SortOption } from '../types';
import { network } from './axiosConfig';
import { mapApiProperty, type ApiProperty } from './mappers/propertyMapper';
import { mockDelay, mockProperties } from './mock';
import { applyFilters, sortProperties } from './propertyQuery';

export async function fetchPropertiesService(
  filters: PropertyFilters = {},
  sort: SortOption = 'popular',
): Promise<Property[]> {
  if (USE_MOCK_API) {
    return mockDelay(
      sortProperties(applyFilters(mockProperties, filters), sort),
    );
  }
  const data = (await network.get(API_ENDPOINTS.properties, {
    params: { ...filters, sort },
  })) as { items?: ApiProperty[] };
  return (data?.items ?? []).map(mapApiProperty);
}

export async function fetchPropertyService(
  id: string,
): Promise<Property | null> {
  if (USE_MOCK_API) {
    return mockDelay(mockProperties.find(p => p.id === id) ?? null);
  }
  const data = (await network.get(API_ENDPOINTS.property(id))) as ApiProperty;
  return data ? mapApiProperty(data) : null;
}

export async function fetchSimilarPropertiesService(
  property: Property,
): Promise<Property[]> {
  const all = await fetchPropertiesService({ category: property.category });
  return all.filter(p => p.id !== property.id).slice(0, 6);
}

export async function fetchAgentPropertiesService(
  agentId: string,
): Promise<Property[]> {
  if (USE_MOCK_API) {
    return mockDelay(mockProperties.filter(p => p.agentId === agentId));
  }
  const data = (await network.get(API_ENDPOINTS.properties, {
    params: { agentId },
  })) as { items?: ApiProperty[] };
  return (data?.items ?? []).map(mapApiProperty);
}
