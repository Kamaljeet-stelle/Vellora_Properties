import { View } from 'react-native';
import {
  AppText,
  Checkbox,
  PhoneField,
  SegmentedControl,
  TextField,
} from '../../../components';
import { useAppTheme } from '../../../theme';
import { isValidEmail } from '../../../utils';
import { isValidLocalPhone } from '../../../utils/phone';
import { ROLE_OPTIONS } from '../data';
import { stepStyles } from './Step.styles';
import type { StepProps } from './stepTypes';

export function StepContact({ draft, onChange, errors = {} }: StepProps) {
  const { colors } = useAppTheme();
  const mobile = draft.mobile ?? '';
  const email = draft.email ?? '';
  // Live format hints while typing; Continue adds the "required" messages.
  const mobileError =
    errors.mobile ??
    (mobile && !isValidLocalPhone(mobile, draft.mobileCountry)
      ? 'Enter a valid mobile number'
      : undefined);
  const emailError =
    errors.email ??
    (email && !isValidEmail(email) ? 'Enter a valid email address' : undefined);

  return (
    <View style={stepStyles.container}>
      <AppText variant="headerTitle" style={stepStyles.heading}>
        Contact Details
      </AppText>
      <View style={stepStyles.group}>
        <AppText variant="label">I am the</AppText>
        <SegmentedControl
          options={ROLE_OPTIONS}
          value={draft.role}
          onChange={role => onChange({ role })}
        />
      </View>
      <TextField
        label="Name"
        placeholder="e.g. John Smith"
        autoCapitalize="words"
        textContentType="name"
        value={draft.contactName ?? ''}
        errorText={errors.contactName}
        maxLength={80}
        onChangeText={contactName => onChange({ contactName })}
      />
      <PhoneField
        label="Mobile"
        countryIso={draft.mobileCountry}
        onChangeCountry={mobileCountry => onChange({ mobileCountry })}
        value={mobile}
        errorText={mobileError}
        onChangeText={text => onChange({ mobile: text })}
      />
      <TextField
        label="Email"
        placeholder="e.g. john@gmail.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="emailAddress"
        value={email}
        errorText={emailError}
        maxLength={120}
        onChangeText={text => onChange({ email: text })}
      />
      <Checkbox
        checked={draft.authorised}
        onChange={authorised => onChange({ authorised })}
        label="I am authorised to sell this property and the details are accurate."
      />
      {errors.authorised ? (
        <AppText variant="caption" color={colors.danger}>
          {errors.authorised}
        </AppText>
      ) : null}
    </View>
  );
}
