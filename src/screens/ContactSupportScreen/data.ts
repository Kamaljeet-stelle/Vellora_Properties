import { isValidEmail } from '../../utils';
import { isValidLocalPhone, joinPhone } from '../../utils/phone';

export type SupportField = 'name' | 'email' | 'country' | 'phone' | 'message';
export type SupportValues = Record<SupportField, string>;
export type SupportErrors = Partial<Record<SupportField, string>>;

export const LIMITS = { name: 80, email: 120, message: 2000 };
const MESSAGE_MIN = 10;

export function validateSupport(v: SupportValues): SupportErrors {
  const e: SupportErrors = {};
  const name = v.name.trim();
  if (!name) {
    e.name = 'Please enter your name';
  } else if (name.length < 2) {
    e.name = 'Please enter your full name';
  }
  if (!v.email.trim()) {
    e.email = 'Please enter your email';
  } else if (!isValidEmail(v.email)) {
    e.email = 'Please enter a valid email';
  }
  // Phone is optional, but must be valid when given.
  if (v.phone.trim() && !isValidLocalPhone(v.phone, v.country)) {
    e.phone = 'Please enter a valid phone number';
  }
  const message = v.message.trim();
  if (!message) {
    e.message = 'Please tell us how we can help';
  } else if (message.length < MESSAGE_MIN) {
    e.message = `Message must be at least ${MESSAGE_MIN} characters`;
  }
  return e;
}

export function fullPhone(v: SupportValues): string | undefined {
  return joinPhone(v.country, v.phone);
}
