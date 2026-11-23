import { useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { useAppSelector } from '../store/hooks';

/** Runs `action` when signed in, otherwise opens the sign-in options. */
export function useRequireAuth() {
  const navigation = useNavigation();
  const isSignedIn = useAppSelector(state => !!state.auth.token);
  const requireAuth = useCallback(
    (action: () => void) => {
      if (isSignedIn) {
        action();
      } else {
        navigation.navigate('Welcome');
      }
    },
    [isSignedIn, navigation],
  );
  return { isSignedIn, requireAuth };
}
