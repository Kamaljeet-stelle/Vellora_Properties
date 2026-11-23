import { PASSWORD_RULES } from '../../utils';
import { validateEmail, type FieldErrors } from '../../utils';

export type SignUpField = 'name' | 'email' | 'password' | 'confirm';
export type SignUpValues = Record<SignUpField, string>;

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

export function validateSignUp(values: SignUpValues): FieldErrors<SignUpField> {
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
  };
}
