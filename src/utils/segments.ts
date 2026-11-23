import type { MarketSegment } from '../constants/appConstants';
import type { PropertyFilters } from '../types';

/** Filters implied by the Buy / New Projects / Commercial switch. */
export function segmentFilters(segment: MarketSegment): PropertyFilters {
  if (segment === 'commercial') {
    return { category: 'commercial' };
  }
  if (segment === 'projects') {
    return { completion: 'off-plan' };
  }
  return { category: 'residential' };
}
