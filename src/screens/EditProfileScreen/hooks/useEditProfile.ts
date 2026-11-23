import { useCallback, useState } from 'react';
import { appAlert } from '../../../components';
import { PHONE_PREFIX } from '../../../constants/appConstants';
import { getApiErrorMessage } from '../../../services/apiError';
import { updateProfileService } from '../../../services/auth.services';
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
      appAlert('Profile updated', 'Your details have been saved.', [
        { text: 'OK', onPress: onSaved },
      ]);
    } catch (e) {
      appAlert(
        'Update failed',
        getApiErrorMessage(e, 'Could not save your profile.'),
      );
    } finally {
      setSaving(false);
    }
  }, [dispatch, form, onSaved, user]);

  return { form, errors, saving, setField, save };
}
