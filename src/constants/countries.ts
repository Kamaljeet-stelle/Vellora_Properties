/**
 * Countries for the phone field's dial-code picker. `min`/`max` = digits in
 * the national number (without the dial code or a leading 0).
 */
export type Country = {
  iso: string;
  name: string;
  dialCode: string;
  flag: string;
  min: number;
  max: number;
};

/** UAE first: Welvorra's market. */
export const DEFAULT_COUNTRY_ISO = 'AE';

export const COUNTRIES: Country[] = [
  { iso: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪', min: 8, max: 9 },
  { iso: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦', min: 9, max: 9 },
  { iso: 'QA', name: 'Qatar', dialCode: '+974', flag: '🇶🇦', min: 8, max: 8 },
  { iso: 'KW', name: 'Kuwait', dialCode: '+965', flag: '🇰🇼', min: 8, max: 8 },
  { iso: 'BH', name: 'Bahrain', dialCode: '+973', flag: '🇧🇭', min: 8, max: 8 },
  { iso: 'OM', name: 'Oman', dialCode: '+968', flag: '🇴🇲', min: 8, max: 8 },
  { iso: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳', min: 10, max: 10 },
  { iso: 'PK', name: 'Pakistan', dialCode: '+92', flag: '🇵🇰', min: 10, max: 10 },
  { iso: 'BD', name: 'Bangladesh', dialCode: '+880', flag: '🇧🇩', min: 10, max: 10 },
  { iso: 'LK', name: 'Sri Lanka', dialCode: '+94', flag: '🇱🇰', min: 9, max: 9 },
  { iso: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵', min: 10, max: 10 },
  { iso: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭', min: 10, max: 10 },
  { iso: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬', min: 10, max: 10 },
  { iso: 'JO', name: 'Jordan', dialCode: '+962', flag: '🇯🇴', min: 9, max: 9 },
  { iso: 'LB', name: 'Lebanon', dialCode: '+961', flag: '🇱🇧', min: 7, max: 8 },
  { iso: 'IQ', name: 'Iraq', dialCode: '+964', flag: '🇮🇶', min: 10, max: 10 },
  { iso: 'IR', name: 'Iran', dialCode: '+98', flag: '🇮🇷', min: 10, max: 10 },
  { iso: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷', min: 10, max: 10 },
  { iso: 'SY', name: 'Syria', dialCode: '+963', flag: '🇸🇾', min: 9, max: 9 },
  { iso: 'YE', name: 'Yemen', dialCode: '+967', flag: '🇾🇪', min: 9, max: 9 },
  { iso: 'PS', name: 'Palestine', dialCode: '+970', flag: '🇵🇸', min: 9, max: 9 },
  { iso: 'MA', name: 'Morocco', dialCode: '+212', flag: '🇲🇦', min: 9, max: 9 },
  { iso: 'DZ', name: 'Algeria', dialCode: '+213', flag: '🇩🇿', min: 9, max: 9 },
  { iso: 'TN', name: 'Tunisia', dialCode: '+216', flag: '🇹🇳', min: 8, max: 8 },
  { iso: 'SD', name: 'Sudan', dialCode: '+249', flag: '🇸🇩', min: 9, max: 9 },
  { iso: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬', min: 10, max: 10 },
  { iso: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪', min: 9, max: 9 },
  { iso: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦', min: 9, max: 9 },
  { iso: 'ET', name: 'Ethiopia', dialCode: '+251', flag: '🇪🇹', min: 9, max: 9 },
  { iso: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧', min: 10, max: 10 },
  { iso: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪', min: 9, max: 9 },
  { iso: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷', min: 9, max: 9 },
  { iso: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪', min: 10, max: 11 },
  { iso: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹', min: 9, max: 10 },
  { iso: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸', min: 9, max: 9 },
  { iso: 'PT', name: 'Portugal', dialCode: '+351', flag: '🇵🇹', min: 9, max: 9 },
  { iso: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱', min: 9, max: 9 },
  { iso: 'BE', name: 'Belgium', dialCode: '+32', flag: '🇧🇪', min: 9, max: 9 },
  { iso: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭', min: 9, max: 9 },
  { iso: 'AT', name: 'Austria', dialCode: '+43', flag: '🇦🇹', min: 10, max: 11 },
  { iso: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪', min: 9, max: 9 },
  { iso: 'NO', name: 'Norway', dialCode: '+47', flag: '🇳🇴', min: 8, max: 8 },
  { iso: 'DK', name: 'Denmark', dialCode: '+45', flag: '🇩🇰', min: 8, max: 8 },
  { iso: 'FI', name: 'Finland', dialCode: '+358', flag: '🇫🇮', min: 9, max: 10 },
  { iso: 'PL', name: 'Poland', dialCode: '+48', flag: '🇵🇱', min: 9, max: 9 },
  { iso: 'GR', name: 'Greece', dialCode: '+30', flag: '🇬🇷', min: 10, max: 10 },
  { iso: 'CY', name: 'Cyprus', dialCode: '+357', flag: '🇨🇾', min: 8, max: 8 },
  { iso: 'RU', name: 'Russia', dialCode: '+7', flag: '🇷🇺', min: 10, max: 10 },
  { iso: 'UA', name: 'Ukraine', dialCode: '+380', flag: '🇺🇦', min: 9, max: 9 },
  { iso: 'KZ', name: 'Kazakhstan', dialCode: '+7', flag: '🇰🇿', min: 10, max: 10 },
  { iso: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸', min: 10, max: 10 },
  { iso: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦', min: 10, max: 10 },
  { iso: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽', min: 10, max: 10 },
  { iso: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷', min: 10, max: 11 },
  { iso: 'AR', name: 'Argentina', dialCode: '+54', flag: '🇦🇷', min: 10, max: 10 },
  { iso: 'CN', name: 'China', dialCode: '+86', flag: '🇨🇳', min: 11, max: 11 },
  { iso: 'HK', name: 'Hong Kong', dialCode: '+852', flag: '🇭🇰', min: 8, max: 8 },
  { iso: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵', min: 10, max: 10 },
  { iso: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷', min: 9, max: 10 },
  { iso: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬', min: 8, max: 8 },
  { iso: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾', min: 9, max: 10 },
  { iso: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩', min: 9, max: 12 },
  { iso: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭', min: 9, max: 9 },
  { iso: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳', min: 9, max: 9 },
  { iso: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺', min: 9, max: 9 },
  { iso: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿', min: 8, max: 10 },
];
