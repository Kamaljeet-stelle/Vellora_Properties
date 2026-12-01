import type { AccountSavedSearch, PropertyFilters } from '../../types';

/**
 * Best-effort filters from a website search URL such as
 * "/for-rent/apartments/dubai-marina?beds=2". Only the purpose is mapped;
 * the rest of the URL uses website slugs the app does not share.
 */
export function filtersFromSearchUrl(url: string): PropertyFilters {
  if (/\/for-rent\b/.test(url)) {
    return { purpose: 'rent' };
  }
  if (/\/for-sale\b/.test(url)) {
    return { purpose: 'sale' };
  }
  return {};
}

export function replaceSearch(
  list: AccountSavedSearch[],
  next: AccountSavedSearch,
) {
  return list.map(s => (s.id === next.id ? next : s));
}
