import type { Agent, Property } from '../../types';
import { isValidEmail } from '../../utils';
import { isValidLocalPhone, joinPhone } from '../../utils/phone';

export type EnquiryField = 'name' | 'email' | 'country' | 'phone' | 'message';
export type EnquiryValues = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

export function defaultMessage(agent: Agent | null, property: Property | null) {
  if (property) {
    return `Hi, I'm interested in ${property.title}. Please send me more details.`;
  }
  const who = agent ? ` ${firstName(agent.name)}` : '';
  return `Hi${who}, I'm interested in your properties. Please get in touch.`;
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number';
  } else if (!isValidLocalPhone(values.phone, values.country)) {
    errors.phone = 'Please enter a valid phone number';
  }
  if (!values.message.trim()) {
    errors.message = 'Please enter a message';
  }
  return errors;
}

export function fullPhone(values: EnquiryValues): string {
  return joinPhone(values.country, values.phone) ?? '';
}
