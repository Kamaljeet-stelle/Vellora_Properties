const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export type PasswordRule = { label: string; test: (v: string) => boolean };

export const PASSWORD_RULES: PasswordRule[] = [
  { label: 'Must have at least 8 characters', test: v => v.length >= 8 },
  { label: 'Must have at least 1 number', test: v => /\d/.test(v) },
  { label: 'Must have at least 1 letter', test: v => /[a-z]/i.test(v) },
  {
    label: 'Must have at least 1 special character (@, #, $, %, etc)',
    test: v => /[^a-z0-9]/i.test(v),
  },
];

export function isValidPhone(value: string): boolean {
  return /^\d{7,10}$/.test(value.replace(/\s/g, ''));
}
