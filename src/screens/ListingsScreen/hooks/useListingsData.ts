import { useAsyncData } from '../../../hooks';
import { fetchPropertiesService } from '../../../services/property.services';
import type { Property, PropertyFilters, SortOption } from '../../../types';

export type ListingsData = { items: Property[]; suggestions: Property[] };

const SUGGESTION_COUNT = 4;

/** Filtered results; when nothing matches, also loads "You Might Also Like". */
export function useListingsData(filters: PropertyFilters, sort: SortOption) {
  return useAsyncData<ListingsData>(async () => {
    const items = await fetchPropertiesService(filters, sort);
    if (items.length) {
      return { items, suggestions: [] };
    }
    const latest = await fetchPropertiesService({}, 'newest');
    return { items, suggestions: latest.slice(0, SUGGESTION_COUNT) };
  }, `${JSON.stringify(filters)}|${sort}`);
}
