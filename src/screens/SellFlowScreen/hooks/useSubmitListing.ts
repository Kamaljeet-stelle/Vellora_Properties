import { useCallback, useState } from 'react';
import { appAlert } from '../../../components';
import { getApiErrorMessage } from '../../../services/apiError';
import { submitListingService } from '../../../services/listing.services';
import { useAppDispatch } from '../../../store/hooks';
import { addMyListing } from '../../../store/slices/listingsSlice';
import type { MyListing, SellDraft } from '../../../types';

export function useSubmitListing() {
  const dispatch = useAppDispatch();
  const [submitting, setSubmitting] = useState(false);

  const submit = useCallback(
    async (draft: SellDraft): Promise<MyListing | null> => {
      setSubmitting(true);
      try {
        const listing = await submitListingService(draft);
        dispatch(addMyListing(listing));
        return listing;
      } catch (e) {
        appAlert(
          'Submission failed',
          getApiErrorMessage(
            e,
            'Could not submit your listing. Please try again.',
          ),
        );
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    [dispatch],
  );

  return { submit, submitting };
}
