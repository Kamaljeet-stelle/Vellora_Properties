import { useCallback, useEffect, useRef, useState } from 'react';
import { appAlert, showApiError, showToast } from '../../../components';
import {
  confirmPasswordService,
  confirmTwoFactorService,
  disableTwoFactorService,
  enableTwoFactorService,
  fetchRecoveryCodesService,
  fetchSecurityStatusService,
  fetchTwoFactorSetupService,
  regenerateRecoveryCodesService,
} from '../../../services/settings.services';
import { getErrorStatus, getFieldErrors } from '../../../services/webRoutes';

export type TwoFactorState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'off' }
  | { kind: 'setup'; svg: string; secretKey?: string }
  | { kind: 'on' };

type Action = () => Promise<void>;

/**
 * Laravel Fortify 2FA, same steps as the website: (confirm password) ->
 * enable -> scan QR -> confirm 6-digit code -> recovery codes.
 * Any call that answers 423 asks for the password, then runs again.
 */
export function useTwoFactor() {
  const [state, setState] = useState<TwoFactorState>({ kind: 'loading' });
  const [codes, setCodes] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [codeError, setCodeError] = useState<string>();
  const [askPassword, setAskPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string>();
  const pending = useRef<Action | null>(null);

  const load = useCallback(async () => {
    setState({ kind: 'loading' });
    try {
      const s = await fetchSecurityStatusService();
      setState({ kind: s.twoFactorEnabled ? 'on' : 'off' });
    } catch (e) {
      setState({
        kind: 'error',
        message: (e as { message?: string })?.message ?? 'Please try again.',
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /** Runs `action`; on 423 keeps it and opens the password prompt. */
  const run = useCallback(async (action: Action, failure: string) => {
    setBusy(true);
    try {
      await action();
    } catch (e) {
      if (getErrorStatus(e) === 423) {
        pending.current = action;
        setPasswordError(undefined);
        setAskPassword(true);
      } else {
        showApiError(e, failure);
      }
    } finally {
      setBusy(false);
    }
  }, []);

  const submitPassword = useCallback(async (password: string) => {
    if (!password) {
      setPasswordError('Enter your password.');
      return;
    }
    setBusy(true);
    try {
      await confirmPasswordService(password);
      setAskPassword(false);
      const action = pending.current;
      pending.current = null;
      if (action) {
        await action();
      }
    } catch (e) {
      const msg = getFieldErrors(e).password;
      if (msg) {
        setPasswordError(msg);
      } else {
        showApiError(e, 'Could not confirm your password.');
      }
    } finally {
      setBusy(false);
    }
  }, []);

  const cancelPassword = useCallback(() => {
    pending.current = null;
    setAskPassword(false);
  }, []);

  const enable = useCallback(
    () =>
      run(async () => {
        await enableTwoFactorService();
        const setup = await fetchTwoFactorSetupService();
        setState({ kind: 'setup', ...setup });
      }, 'Could not start two-factor setup.'),
    [run],
  );

  const confirmCode = useCallback(
    async (code: string) => {
      if (!/^\d{6}$/.test(code.trim())) {
        setCodeError('Enter the 6-digit code from your authenticator app.');
        return;
      }
      setCodeError(undefined);
      setBusy(true);
      try {
        await confirmTwoFactorService(code);
        setState({ kind: 'on' });
        setCodes(await fetchRecoveryCodesService().catch(() => null));
        showToast('Two-factor authentication is on.', { type: 'success' });
      } catch (e) {
        const msg = getFieldErrors(e).code;
        if (msg) {
          setCodeError(msg);
        } else {
          showApiError(e, 'That code did not work.');
        }
      } finally {
        setBusy(false);
      }
    },
    [],
  );

  const showCodes = useCallback(
    () =>
      run(async () => {
        setCodes(await fetchRecoveryCodesService());
      }, 'Could not load recovery codes.'),
    [run],
  );

  const regenerateCodes = useCallback(
    () =>
      run(async () => {
        setCodes(await regenerateRecoveryCodesService());
        showToast('New recovery codes created.', { type: 'success' });
      }, 'Could not create new recovery codes.'),
    [run],
  );

  const disable = useCallback(() => {
    appAlert(
      'Turn off two-factor authentication?',
      'Signing in will only need your password.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Turn off',
          style: 'destructive',
          onPress: () =>
            run(async () => {
              await disableTwoFactorService();
              setCodes(null);
              setState({ kind: 'off' });
              showToast('Two-factor authentication is off.', {
                type: 'success',
              });
            }, 'Could not turn off two-factor authentication.'),
        },
      ],
    );
  }, [run]);

  /** Leaves setup without confirming: the server keeps 2FA off. */
  const cancelSetup = useCallback(() => setState({ kind: 'off' }), []);

  return {
    state,
    codes,
    busy,
    codeError,
    askPassword,
    passwordError,
    reload: load,
    enable,
    confirmCode,
    cancelSetup,
    showCodes,
    regenerateCodes,
    disable,
    submitPassword,
    cancelPassword,
  };
}
