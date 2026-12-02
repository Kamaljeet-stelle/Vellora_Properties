import { isValidEmail } from '../../utils';
import { isValidLocalPhone } from '../../utils/phone';

export type ProfileForm = {
  name: string;
  email: string;
  /** ISO code of the phone's country, e.g. "AE". */
  country: string;
  phone: string;
};
export type ProfileErrors = Partial<Record<keyof ProfileForm, string>>;

export function validateProfile(form: ProfileForm): ProfileErrors {
  const errors: ProfileErrors = {};
  if (!form.name.trim()) {
    errors.name = 'Enter your name';
  }
  if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (form.phone && !isValidLocalPhone(form.phone, form.country)) {
    errors.phone = 'Enter a valid mobile number';
  }
  return errors;
}

