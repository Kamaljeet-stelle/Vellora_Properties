import { PROPERTY_TYPE_LABELS } from '../../constants/appConstants';
import type { PropertyFilters, SortOption } from '../../types';
import { formatCompactPrice } from '../../utils';

export const DEFAULT_SEARCH_LABEL = 'All of the UAE';

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price (low to high)' },
  { value: 'price-desc', label: 'Price (high to low)' },
];

export const SORT_SHORT_LABELS: Record<SortOption, string> = {
  popular: 'Popular',
  newest: 'Newest',
  'price-asc': 'Price ↑',
  'price-desc': 'Price ↓',
};

export function getSearchLabel(
  filters: PropertyFilters,
  title?: string,
): string {
  return filters.query?.trim() || title || DEFAULT_SEARCH_LABEL;
}

export function getTypeChipLabel(filters: PropertyFilters): string {
  const types = filters.propertyTypes ?? [];
  if (types.length === 1) {
    return PROPERTY_TYPE_LABELS[types[0]];
  }
  return types.length > 1 ? `Type (${types.length})` : 'Type';
}

export function getPriceChipLabel({
  minPrice,
  maxPrice,
}: PropertyFilters): string {
  if (minPrice != null && maxPrice != null) {
    return `${formatCompactPrice(minPrice)}–${formatCompactPrice(maxPrice)}`;
  }
  if (minPrice != null) {
    return `From ${formatCompactPrice(minPrice)}`;
  }
  return maxPrice != null ? `Up to ${formatCompactPrice(maxPrice)}` : 'Price';
}

export function getBedsChipLabel({
  bedrooms,
  bathrooms,
}: PropertyFilters): string {
  const selected = (bedrooms?.length ?? 0) + (bathrooms?.length ?? 0);
  return selected ? `Beds & baths (${selected})` : 'Beds & baths';
}

export function isPriceActive(f: PropertyFilters): boolean {
  return f.minPrice != null || f.maxPrice != null;
}

export function isBedsActive(f: PropertyFilters): boolean {
  return !!(f.bedrooms?.length || f.bathrooms?.length);
}

/** Human label for a saved search, e.g. "Villa in Dubai Marina". */
export function buildSavedSearchLabel(
  filters: PropertyFilters,
  title?: string,
): string {
  const types = filters.propertyTypes ?? [];
  const what = types.length
    ? types.map(t => PROPERTY_TYPE_LABELS[t]).join(', ')
    : 'Properties';
  return `${what} in ${getSearchLabel(filters, title)}`;
}
