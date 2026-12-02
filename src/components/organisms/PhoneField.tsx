import { useMemo, useState } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { COUNTRIES } from '../../constants/countries';
import { countryByIso } from '../../utils/phone';
import { TextField } from '../atoms';
import { SelectSheet } from './SelectSheet';

type PhoneFieldProps = {
  label?: string;
  /** Selected country, ISO code e.g. "AE". */
  countryIso: string;
  onChangeCountry: (iso: string) => void;
  /** National number digits (no dial code). */
  value: string;
  onChangeText: (digits: string) => void;
  errorText?: string;
  placeholder?: string;
  containerStyle?: StyleProp<ViewStyle>;
  onSubmitEditing?: () => void;
};

const OPTIONS = COUNTRIES.map(c => ({
  value: c.iso,
  label: `${c.flag}  ${c.name} (${c.dialCode})`,
}));

/** Phone number input with a tappable flag + dial code country picker. */
export function PhoneField({
  label,
  countryIso,
  onChangeCountry,
  value,
  onChangeText,
  errorText,
  placeholder,
  containerStyle,
  onSubmitEditing,
}: PhoneFieldProps) {
  const [picking, setPicking] = useState(false);
  const country = useMemo(() => countryByIso(countryIso), [countryIso]);

  return (
    <>
      <TextField
        label={label}
        prefix={`${country.flag} ${country.dialCode}`}
        onPrefixPress={() => setPicking(true)}
        prefixAccessibilityLabel={`Country code ${country.name} ${country.dialCode}, change`}
        accessibilityLabel={label ?? 'Phone number'}
        placeholder={placeholder ?? 'Phone number'}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        autoComplete="tel"
        maxLength={country.max + 1}
        value={value}
        errorText={errorText}
        containerStyle={containerStyle}
        onSubmitEditing={onSubmitEditing}
        onChangeText={text => onChangeText(text.replace(/\D/g, ''))}
      />
      <SelectSheet
        visible={picking}
        title="Country code"
        searchPlaceholder="Search country or code"
        options={OPTIONS}
        value={country.iso}
        onSelect={onChangeCountry}
        onClose={() => setPicking(false)}
      />
    </>
  );
}
