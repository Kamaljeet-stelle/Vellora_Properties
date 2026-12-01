import { useCallback, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import {
  changeListingStatusService,
  deleteListingService,
  fetchOwnerListingsService,
} from '../../../services/owner.services';
import type { ListingAction, ListingArea, OwnerListing } from '../../../types';
import { ACTION_DONE } from '../data';
import { usePagedList } from '../../../hooks';

/** "My Properties" list for a status tab + search, with row actions. */
export function useOwnerListings(
  status: string,
  search: string,
  area: ListingArea = 'owner',
) {
  const list = usePagedList(
    page => fetchOwnerListingsService({ status, search, page }, area),
    `${area}|${status}|${search}`,
    'Could not load your properties.',
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const { reload } = list;

  const runAction = useCallback(
    async (listing: OwnerListing, action: ListingAction) => {
      setBusyId(listing.id);
      try {
        await changeListingStatusService(listing.id, action, area);
        showToast(ACTION_DONE[action], { type: 'success' });
      } catch (e) {
        showApiError(e, 'Could not update this property.');
      } finally {
        setBusyId(null);
        reload();
      }
    },
    [area, reload],
  );

  const remove = useCallback(
    async (listing: OwnerListing) => {
      setBusyId(listing.id);
      try {
        await deleteListingService(listing.id, area);
        showToast('Property deleted.', { type: 'success' });
      } catch (e) {
        showApiError(e, 'Could not delete this property.');
      } finally {
        setBusyId(null);
        reload();
      }
    },
    [area, reload],
  );

  return { ...list, busyId, runAction, remove };
}
