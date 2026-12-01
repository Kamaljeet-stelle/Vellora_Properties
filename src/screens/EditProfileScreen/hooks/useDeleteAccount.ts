import { useCallback, useState } from 'react';
import { appAlert, showApiError, showToast } from '../../../components';
import { deleteAccountAndSignOutService } from '../../../services/auth.services';
import { getFieldErrors } from '../../../services/webRoutes';
import { useAppDispatch } from '../../../store/hooks';
import { signOut } from '../../../store/slices/authSlice';

/** Website "Delete account": password-confirmed, permanent, then signs out. */
export function useDeleteAccount(onDeleted: () => void) {
  const dispatch = useAppDispatch();
  const [password, setPasswordState] = useState('');
  const [error, setError] = useState<string>();
  const [deleting, setDeleting] = useState(false);

  const setPassword = useCallback((value: string) => {
    setPasswordState(value);
    setError(undefined);
  }, []);

  const run = useCallback(async () => {
    setDeleting(true);
    try {
      await deleteAccountAndSignOutService(password);
      dispatch(signOut());
      showToast('Your account has been deleted.', { type: 'success' });
      onDeleted();
    } catch (e) {
      const fieldError = getFieldErrors(e).password;
      if (fieldError) {
        setError(fieldError);
      } else {
        showApiError(e, 'Could not delete your account.', 'Delete failed');
      }
    } finally {
      setDeleting(false);
    }
  }, [dispatch, onDeleted, password]);

  const confirmDelete = useCallback(() => {
    if (!password) {
      setError('Enter your password to confirm.');
      return;
    }
    appAlert(
      'Delete account?',
      'This permanently removes your account and saved data. It cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: run },
      ],
    );
  }, [password, run]);

  return { password, setPassword, error, deleting, confirmDelete };
}
