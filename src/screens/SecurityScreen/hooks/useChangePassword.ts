import { useCallback, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import { changePasswordService } from '../../../services/settings.services';
import { getFieldErrors } from '../../../services/webRoutes';
import { PASSWORD_RULES } from '../../../utils';

export type PasswordForm = { current: string; next: string; confirm: string };
type Errors = Partial<Record<keyof PasswordForm, string>>;

const EMPTY: PasswordForm = { current: '', next: '', confirm: '' };

/** Website "Update password" (PUT /settings/password). */
export function useChangePassword() {
  const [form, setForm] = useState<PasswordForm>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const setField = useCallback((key: keyof PasswordForm, value: string) => {
    setForm(f => ({ ...f, [key]: value }));
    setErrors(e => ({ ...e, [key]: undefined }));
  }, []);

  const save = useCallback(async () => {
    const found: Errors = {};
    if (!form.current) {
      found.current = 'Enter your current password';
    }
    if (!PASSWORD_RULES.every(r => r.test(form.next))) {
      found.next = 'Password does not meet all the rules';
    }
    if (form.confirm !== form.next) {
      found.confirm = 'Passwords do not match';
    }
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      return;
    }
    setSaving(true);
    try {
      await changePasswordService({
        currentPassword: form.current,
        password: form.next,
        confirmation: form.confirm,
      });
      setForm(EMPTY);
      showToast('Your password has been updated.', { type: 'success' });
    } catch (e) {
      const server = getFieldErrors(e);
      if (server.current_password || server.password) {
        setErrors({
          current: server.current_password,
          next: server.password,
        });
      } else {
        showApiError(e, 'Could not update your password.');
      }
    } finally {
      setSaving(false);
    }
  }, [form]);

  return { form, errors, saving, setField, save };
}
