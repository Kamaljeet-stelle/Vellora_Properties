import type { ListingStatus, MyListing } from '../../types';

export const LISTING_STATUS_LABELS: Record<ListingStatus, string> = {
  'under-review': 'Under review',
  live: 'Live',
  rejected: 'Rejected',
  sold: 'Sold',
};

/** Keeps listings already in the store and appends fetched ones not seen yet. */
export function mergeListings(
  existing: MyListing[],
  fetched: MyListing[],
): MyListing[] {
  const ids = new Set(existing.map(l => l.id));
  return [...existing, ...fetched.filter(l => !ids.has(l.id))];
}
