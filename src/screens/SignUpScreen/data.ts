import type { AccountRole } from '../../services/auth.services';
import { PASSWORD_RULES } from '../../utils';
import { validateEmail, type FieldErrors } from '../../utils';

/** Same choices as the website's "I want to register as" select. */
export const ROLE_OPTIONS: { value: AccountRole; label: string }[] = [
  { value: 'buyer', label: 'Buyer' },
  { value: 'owner', label: 'Owner' },
  { value: 'agent', label: 'Agent' },
];

export const DEFAULT_ROLE: AccountRole = 'buyer';

export type SignUpField = 'name' | 'email' | 'password' | 'confirm';
export type SignUpValues = Record<SignUpField, string>;
export type SignUpErrors = FieldErrors<SignUpField | 'terms'>;

export const EMPTY_SIGN_UP: SignUpValues = {
  name: '',
  email: '',
  password: '',
  confirm: '',
};

export function getPasswordRuleStates(password: string) {
  return PASSWORD_RULES.map(rule => ({
    label: rule.label,
    passed: rule.test(password),
  }));
}

export function validateSignUp(
  values: SignUpValues,
  acceptedTerms: boolean,
): SignUpErrors {
  const passwordOk = PASSWORD_RULES.every(rule => rule.test(values.password));
  return {
    name: values.name.trim() ? undefined : 'Name is required',
    email: validateEmail(values.email),
    password: !values.password
      ? 'Password is required'
      : passwordOk
      ? undefined
      : 'Password does not meet all the rules below',
    confirm: !values.confirm
      ? 'Please confirm your password'
      : values.confirm === values.password
      ? undefined
      : 'Passwords do not match',
    terms: acceptedTerms
      ? undefined
      : 'Please accept the Terms and Conditions to continue',
  };
}
