import { PHONE_PREFIX } from '../constants/appConstants';

/** "+971 50 123" -> "50123" (digits after the country prefix). */
export function stripPhonePrefix(phone?: string): string {
  return (phone ?? '').replace(PHONE_PREFIX, '').replace(/\D/g, '');
}
