import { useCallback } from 'react';
import { Linking } from 'react-native';
import { appAlert } from '../../../components';
import { SUPPORT_EMAIL } from '../../../constants/appConstants';
import { getApiErrorMessage } from '../../../services/apiError';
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
      appAlert('Sign out failed', getApiErrorMessage(e, 'Please try again.'));
    }
  }, [dispatch]);

  const confirmSignOut = useCallback(() => {
    appAlert('Sign out?', 'You can sign back in at any time.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', onPress: doSignOut },
    ]);
  }, [doSignOut]);

  const confirmDelete = useCallback(() => {
    appAlert(
      'Delete account?',
      'Your profile, saved properties and listings will be permanently removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            appAlert(
              'Request received',
              'We will delete your account and email you a confirmation.',
              [{ text: 'OK', onPress: doSignOut }],
            ),
        },
      ],
    );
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
    confirmDelete,
    openLocationSettings,
    contactSupport,
  };
}
