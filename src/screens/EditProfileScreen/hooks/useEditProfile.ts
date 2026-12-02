import { useCallback, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import {
  resendVerificationService,
  updateProfileService,
} from '../../../services/auth.services';
import { getFieldErrors } from '../../../services/webRoutes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setAuthUser } from '../../../store/slices/authSlice';
import { joinPhone, splitPhone } from '../../../utils/phone';
import {
  validateProfile,
  type ProfileErrors,
  type ProfileForm,
} from '../data';

export function useEditProfile(onSaved: () => void) {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const [form, setForm] = useState<ProfileForm>(() => {
    const phone = splitPhone(user?.phone);
    return {
      name: user?.name ?? '',
      email: user?.email ?? '',
      country: phone.country.iso,
      phone: phone.local,
    };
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
        phone: joinPhone(form.country, form.phone),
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
