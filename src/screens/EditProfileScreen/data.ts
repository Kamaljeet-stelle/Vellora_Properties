import { stripPhonePrefix } from '../../utils/phone';
import { isValidEmail, isValidPhone } from '../../utils';

export type ProfileForm = { name: string; email: string; phone: string };
export type ProfileErrors = Partial<Record<keyof ProfileForm, string>>;

export function validateProfile(form: ProfileForm): ProfileErrors {
  const errors: ProfileErrors = {};
  if (!form.name.trim()) {
    errors.name = 'Enter your name';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (form.phone && !isValidPhone(form.phone)) {
    errors.phone = 'Enter a valid mobile number';
  }
  return errors;
}

export { stripPhonePrefix };
