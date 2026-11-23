import { View } from 'react-native';
import {
  AppText,
  Checkbox,
  SegmentedControl,
  TextField,
} from '../../../components';
import { PHONE_PREFIX } from '../../../constants/appConstants';
import { isValidEmail, isValidPhone } from '../../../utils';
import { ROLE_OPTIONS } from '../data';
import { stepStyles } from './Step.styles';
import type { StepProps } from './stepTypes';

export function StepContact({ draft, onChange }: StepProps) {
  const mobile = draft.mobile ?? '';
  const email = draft.email ?? '';
  const mobileError =
    mobile && !isValidPhone(mobile) ? 'Enter a valid mobile number' : undefined;
  const emailError =
    email && !isValidEmail(email) ? 'Enter a valid email address' : undefined;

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
        onChangeText={contactName => onChange({ contactName })}
      />
      <TextField
        label="Mobile"
        prefix={PHONE_PREFIX}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        value={mobile}
        errorText={mobileError}
        onChangeText={text => onChange({ mobile: text.replace(/\D/g, '') })}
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
        onChangeText={text => onChange({ email: text })}
      />
      <Checkbox
        checked={draft.authorised}
        onChange={authorised => onChange({ authorised })}
        label="I am authorised to sell this property and the details are accurate."
      />
    </View>
  );
}
