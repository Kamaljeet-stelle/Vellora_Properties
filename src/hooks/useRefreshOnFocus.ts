import { useNavigation } from '@react-navigation/native';
import { useEffect, useRef } from 'react';

/** Calls `reload` when the screen regains focus (e.g. back from the form). */
export function useRefreshOnFocus(reload: () => void) {
  const navigation = useNavigation();
  const reloadRef = useRef(reload);
  reloadRef.current = reload;
  useEffect(() => {
    let first = true;
    return navigation.addListener('focus', () => {
      if (first) {
        first = false;
        return;
      }
      reloadRef.current();
    });
  }, [navigation]);
}
