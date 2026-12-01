import { useCallback } from 'react';
import { Linking } from 'react-native';
import { appAlert, showApiError } from '../../../components';
import { SUPPORT_EMAIL } from '../../../constants/appConstants';
import { signOutService } from '../../../services/auth.services';
import { useAppDispatch } from '../../../store/hooks';
import { signOut } from '../../../store/slices/authSlice';

/** Account and device actions behind the Profile menu (all confirm first). */
export function useProfileActions() {
  const dispatch = useAppDispatch();

  const doSignOut = useCallback(async () => {
    try {
      await signOutService();
      dispatch(signOut());
    } catch (e) {
      showApiError(e, 'Please try again.', 'Sign out failed');
    }
  }, [dispatch]);

  const confirmSignOut = useCallback(() => {
    appAlert('Sign out?', 'You can sign back in at any time.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', onPress: doSignOut },
    ]);
  }, [doSignOut]);

  const openLocationSettings = useCallback(() => {
    appAlert(
      'Location access',
      'To change location access for Welvorra, open your device Settings.',
      [
        { text: 'Not now', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ],
    );
  }, []);

  const contactSupport = useCallback(() => {
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(() =>
      appAlert('Unable to open email', `Write to us at ${SUPPORT_EMAIL}`),
    );
  }, []);

  return {
    confirmSignOut,
    openLocationSettings,
    contactSupport,
  };
}
