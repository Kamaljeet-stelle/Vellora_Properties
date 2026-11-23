import { validateEmail, type FieldErrors } from '../../utils';

export { hasErrors, validateEmail, type FieldErrors } from '../../utils';

export type SignInField = 'email' | 'password';

export function validateSignIn(
  email: string,
  password: string,
): FieldErrors<SignInField> {
  return {
    email: validateEmail(email),
    password: password ? undefined : 'Password is required',
  };
}
