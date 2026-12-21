import { useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { showApiError } from '../components';
import { toggleFavouriteService } from '../services/account.services';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleSavedProperty } from '../store/slices/savedSlice';

/**
 * Saved properties. Signed-out users are sent to Sign In instead. Otherwise
 * the heart flips immediately, the change is sent to POST /favourites/{slug}
 * and undone if that fails.
 */
const NO_IDS: string[] = [];

export function useSavedProperties() {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const isSignedIn = useAppSelector(state => !!state.auth.token);
  const storedIds = useAppSelector(state => state.saved.propertyIds);
  // Guests have no saved list; hide anything left from an earlier session.
  const savedIds = isSignedIn ? storedIds : NO_IDS;
  const toggle = useCallback(
    async (id: string) => {
      if (!isSignedIn) {
        navigation.navigate('SignIn');
        return;
      }
      dispatch(toggleSavedProperty(id));
      try {
        await toggleFavouriteService(id);
      } catch (e) {
        dispatch(toggleSavedProperty(id));
        showApiError(e, 'Please try again.', 'Unable to update saved properties');
      }
    },
    [dispatch, isSignedIn, navigation],
  );
  return { savedIds, toggle };
}
