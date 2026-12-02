import { useCallback, useState } from 'react';
import { appAlert, showApiError } from '../../../components';
import { sendContactMessageService } from '../../../services/content.services';
import { useAppSelector } from '../../../store/hooks';
import { splitPhone } from '../../../utils/phone';
import {
  fullPhone,
  validateSupport,
  type SupportErrors,
  type SupportField,
  type SupportValues,
} from '../data';

/** Contact support form: prefilled from the signed-in user, sent via the API. */
export function useSupportForm(onSent: () => void) {
  const user = useAppSelector(state => state.auth.user);
  const [values, setValues] = useState<SupportValues>(() => {
    const phone = splitPhone(user?.phone);
    return {
      name: user?.name ?? '',
      email: user?.email ?? '',
      country: phone.country.iso,
      phone: phone.local,
      message: '',
    };
  });
  const [errors, setErrors] = useState<SupportErrors>({});
  const [sending, setSending] = useState(false);

  const setField = useCallback((field: SupportField, text: string) => {
    setValues(prev => ({ ...prev, [field]: text }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const submit = async () => {
    const found = validateSupport(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      return;
    }
    setSending(true);
    try {
      await sendContactMessageService({
        name: values.name,
        email: values.email,
        phone: fullPhone(values),
        message: values.message,
      });
      appAlert(
        'Message sent',
        "Thanks for getting in touch. We'll reply to your email shortly.",
        [{ text: 'OK', onPress: onSent }],
      );
    } catch (e) {
      showApiError(e, 'Please try again.', 'Unable to send message');
    } finally {
      setSending(false);
    }
  };

  return { values, errors, sending, setField, submit };
}
