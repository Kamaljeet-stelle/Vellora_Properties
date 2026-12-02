import { useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { showApiError, showToast } from '../components';
import { socialSignInService } from '../services/auth.services';
import {
  getSocialCredential,
  SocialSignInCancelled,
  type SocialProvider,
} from '../services/socialProviders';
import { useAppDispatch } from '../store/hooks';
import { signIn } from '../store/slices/authSlice';

const LABELS: Record<SocialProvider, string> = {
  apple: 'Apple',
  facebook: 'Facebook',
};

/**
 * "Continue with Apple / Facebook": opens the provider's sheet, sends its
 * token to the backend, then signs in like the email flow.
 */
export function useSocialSignIn() {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const [busy, setBusy] = useState<SocialProvider | null>(null);

  const signInWith = useCallback(
    async (provider: SocialProvider) => {
      if (busy) {
        return;
      }
      setBusy(provider);
      try {
        const credential = await getSocialCredential(provider);
        const result = await socialSignInService(credential);
        dispatch(signIn(result));
        showToast(`Welcome, ${result.user.name}`, { type: 'success' });
        navigation.navigate('MainTabs');
      } catch (e) {
        if (!(e instanceof SocialSignInCancelled)) {
          showApiError(
            e,
            `Unable to sign in with ${LABELS[provider]}. Please try again.`,
            'Sign-in failed',
          );
        }
      } finally {
        setBusy(null);
      }
    },
    [busy, dispatch, navigation],
  );

  return { signInWith, busy };
}
