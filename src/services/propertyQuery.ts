import type { Property, PropertyFilters, SortOption } from '../types';

/** Client-side filtering used by mock mode (and offline saved lists). */
export function applyFilters(
  items: Property[],
  f: PropertyFilters,
): Property[] {
  const q = f.query?.trim().toLowerCase();
  const kw = f.keywords?.trim().toLowerCase();
  return items.filter(p => {
    if (q && q !== 'all of the uae') {
      const hay = `${p.title} ${p.community} ${p.city}`.toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    if (f.category && f.category !== 'all' && p.category !== f.category) {
      return false;
    }
    if (f.propertyTypes?.length && !f.propertyTypes.includes(p.propertyType)) {
      return false;
    }
    if (f.minPrice != null && p.price < f.minPrice) {
      return false;
    }
    if (f.maxPrice != null && p.price > f.maxPrice) {
      return false;
    }
    if (f.bedrooms?.length && !matchesCount(p.bedrooms ?? 0, f.bedrooms)) {
      return false;
    }
    if (f.bathrooms?.length && !matchesCount(p.bathrooms ?? 0, f.bathrooms)) {
      return false;
    }
    if (f.minArea != null && (p.areaSqft ?? 0) < f.minArea) {
      return false;
    }
    if (f.maxArea != null && (p.areaSqft ?? 0) > f.maxArea) {
      return false;
    }
    if (
      f.completion &&
      f.completion !== 'all' &&
      p.completion !== f.completion
    ) {
      return false;
    }
    if (
      f.furnishing &&
      f.furnishing !== 'any' &&
      p.furnishing !== f.furnishing
    ) {
      return false;
    }
    if (
      f.amenities?.length &&
      !f.amenities.every(a => p.amenities.includes(a))
    ) {
      return false;
    }
    if (f.verifiedOnly && !p.verified) {
      return false;
    }
    if (kw && !`${p.title} ${p.description ?? ''}`.toLowerCase().includes(kw)) {
      return false;
    }
    return true;
  });
}

/** 0 = studio, 5 = "5+". */
function matchesCount(value: number, wanted: number[]): boolean {
  return wanted.some(w => (w >= 5 ? value >= 5 : value === w));
}

export function sortProperties(
  items: Property[],
  sort: SortOption,
): Property[] {
  const copy = [...items];
  switch (sort) {
    case 'newest':
      return copy.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    default:
      return copy.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
}

/** Number of active filter groups, shown on the Filters chip badge. */
export function countActiveFilters(f: PropertyFilters): number {
  return [
    f.category && f.category !== 'all',
    f.propertyTypes?.length,
    f.minPrice != null || f.maxPrice != null,
    f.bedrooms?.length,
    f.bathrooms?.length,
    f.minArea != null || f.maxArea != null,
    f.completion && f.completion !== 'all',
    f.furnishing && f.furnishing !== 'any',
    f.amenities?.length,
    f.keywords?.trim(),
    f.verifiedOnly,
  ].filter(Boolean).length;
}
