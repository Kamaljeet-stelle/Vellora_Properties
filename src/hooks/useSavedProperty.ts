import { useCallback } from 'react';
import { appAlert } from '../components/common/AppAlert';
import { toggleFavouriteService } from '../services/account.services';
import { getApiErrorMessage } from '../services/apiError';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleSavedProperty } from '../store/slices/savedSlice';

/**
 * Saved properties. The heart flips immediately; with a server session the
 * change is sent to POST /favourites/{slug} and undone if that fails.
 */
export function useSavedProperties() {
  const dispatch = useAppDispatch();
  const savedIds = useAppSelector(state => state.saved.propertyIds);
  const toggle = useCallback(
    async (id: string) => {
      dispatch(toggleSavedProperty(id));
      try {
        await toggleFavouriteService(id);
      } catch (e) {
        dispatch(toggleSavedProperty(id));
        appAlert(
          'Unable to update saved properties',
          getApiErrorMessage(e, 'Please try again.'),
        );
      }
    },
    [dispatch],
  );
  return { savedIds, toggle };
}
