import { useCallback, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import { PHONE_PREFIX } from '../../../constants/appConstants';
import {
  resendVerificationService,
  updateProfileService,
} from '../../../services/auth.services';
import { getFieldErrors } from '../../../services/webRoutes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setAuthUser } from '../../../store/slices/authSlice';
import {
  stripPhonePrefix,
  validateProfile,
  type ProfileErrors,
  type ProfileForm,
} from '../data';

export function useEditProfile(onSaved: () => void) {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const [form, setForm] = useState<ProfileForm>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: stripPhonePrefix(user?.phone),
  });
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [saving, setSaving] = useState(false);
  const [resending, setResending] = useState(false);

  const setField = useCallback((key: keyof ProfileForm, value: string) => {
    setForm(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: undefined }));
  }, []);

  const save = useCallback(async () => {
    const found = validateProfile(form);
    setErrors(found);
    if (Object.keys(found).length > 0 || !user) {
      return;
    }
    setSaving(true);
    try {
      const updated = await updateProfileService({
        ...user,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone ? `${PHONE_PREFIX}${form.phone}` : undefined,
      });
      dispatch(setAuthUser(updated));
      showToast('Your details have been saved.', {
        type: 'success',
        title: 'Profile updated',
      });
      onSaved();
    } catch (e) {
      // 422 from PATCH /settings/profile, e.g. "The email has already been taken."
      const server = getFieldErrors(e);
      if (server.name || server.email) {
        setErrors({ name: server.name, email: server.email });
      } else {
        showApiError(e, 'Could not save your profile.', 'Update failed');
      }
    } finally {
      setSaving(false);
    }
  }, [dispatch, form, onSaved, user]);

  const resendVerification = useCallback(async () => {
    setResending(true);
    try {
      showToast(await resendVerificationService(), { type: 'success' });
    } catch (e) {
      showApiError(e, 'Could not send the verification email.');
    } finally {
      setResending(false);
    }
  }, []);

  return {
    form,
    errors,
    saving,
    setField,
    save,
    emailUnverified: user?.emailVerified === false,
    resending,
    resendVerification,
  };
}
