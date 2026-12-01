import { useCallback, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import {
  fetchOwnerEnquiriesService,
  updateOwnerEnquiryService,
} from '../../../services/owner.services';
import { usePagedList } from '../../../hooks';
import type { ListingArea } from '../../../types';

type Filters = { status: string; source: string; search: string };

/** Owner enquiries (leads) for the current filters, with status/notes save. */
export function useOwnerEnquiries(
  { status, source, search }: Filters,
  area: ListingArea = 'owner',
) {
  const noun = area === 'agent' ? 'lead' : 'enquiry';
  const list = usePagedList(
    page => fetchOwnerEnquiriesService({ status, source, search, page }, area),
    `${area}|${status}|${source}|${search}`,
    area === 'agent' ? 'Could not load your leads.' : 'Could not load your enquiries.',
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const { reload } = list;

  const save = useCallback(
    async (id: string, patch: { status: string; notes: string }) => {
      setBusyId(id);
      try {
        await updateOwnerEnquiryService(id, patch, area);
        showToast(area === 'agent' ? 'Lead updated.' : 'Enquiry updated.', {
          type: 'success',
        });
        reload();
      } catch (e) {
        showApiError(e, `Could not update this ${noun}.`);
      } finally {
        setBusyId(null);
      }
    },
    [area, noun, reload],
  );

  return { ...list, busyId, save };
}
