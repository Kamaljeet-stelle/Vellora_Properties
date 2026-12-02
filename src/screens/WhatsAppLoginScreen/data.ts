import { cleanLocal, isValidLocalPhone, joinPhone } from '../../utils/phone';

export const CODE_LENGTH = 6;
/** Seconds before "Resend code" is enabled again. */
export const RESEND_SECONDS = 30;

/** "+971501234567" (E.164, what the backend expects). */
export function toE164(iso: string, localNumber: string): string {
  return joinPhone(iso, localNumber) ?? '';
}

export function validateLocalNumber(
  localNumber: string,
  iso: string,
): string | undefined {
  if (!cleanLocal(localNumber)) {
    return 'Enter your WhatsApp number';
  }
  return isValidLocalPhone(localNumber, iso)
    ? undefined
    : 'Enter a valid mobile number';
}

export function validateCode(code: string): string | undefined {
  return new RegExp(`^\\d{${CODE_LENGTH}}$`).test(code.trim())
    ? undefined
    : `Enter the ${CODE_LENGTH}-digit code`;
}
