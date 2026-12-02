import {
  COUNTRIES,
  DEFAULT_COUNTRY_ISO,
  type Country,
} from '../constants/countries';

export const DEFAULT_COUNTRY =
  COUNTRIES.find(c => c.iso === DEFAULT_COUNTRY_ISO) ?? COUNTRIES[0];

/** Country for an ISO code ("AE"), falling back to the UAE. */
export function countryByIso(iso?: string): Country {
  return COUNTRIES.find(c => c.iso === iso) ?? DEFAULT_COUNTRY;
}

/** National number digits: no spaces, no leading trunk 0. */
export function cleanLocal(local: string): string {
  return local.replace(/\D/g, '').replace(/^0+/, '');
}

/**
 * Splits a stored number ("+971501234567") into its country and national
 * digits, matching the longest dial code. Numbers without "+" stay local to
 * the default country.
 */
export function splitPhone(phone?: string | null): {
  country: Country;
  local: string;
} {
  const raw = (phone ?? '').trim();
  if (!raw.startsWith('+')) {
    return { country: DEFAULT_COUNTRY, local: cleanLocal(raw) };
  }
  const digits = raw.replace(/\D/g, '');
  const match = [...COUNTRIES]
    .sort((a, b) => b.dialCode.length - a.dialCode.length)
    .find(c => digits.startsWith(c.dialCode.slice(1)));
  if (!match) {
    return { country: DEFAULT_COUNTRY, local: digits };
  }
  // Prefer the default country when dial codes are shared (+1, +7).
  const country =
    match.dialCode === DEFAULT_COUNTRY.dialCode ? DEFAULT_COUNTRY : match;
  return {
    country,
    local: cleanLocal(digits.slice(match.dialCode.length - 1)),
  };
}

/** "+971" + "050 123 4567" -> "+971501234567"; undefined when empty. */
export function joinPhone(iso: string, local: string): string | undefined {
  const digits = cleanLocal(local);
  return digits ? `${countryByIso(iso).dialCode}${digits}` : undefined;
}

/** Length check for the selected country's national number. */
export function isValidLocalPhone(local: string, iso?: string): boolean {
  const digits = cleanLocal(local);
  const { min, max } = countryByIso(iso);
  return /^\d+$/.test(digits) && digits.length >= min && digits.length <= max;
}

/** Local digits of a stored number (kept for older call sites). */
export function stripPhonePrefix(phone?: string): string {
  return splitPhone(phone).local;
}
