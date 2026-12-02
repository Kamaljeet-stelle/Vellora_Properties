import { ScrollView } from 'react-native';
import {
  AppButton,
  AppText,
  PhoneField,
  ScreenLayout,
  TextField,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { LIMITS } from './data';
import { useSupportForm } from './hooks/useSupportForm';
import { styles } from './styles';

type Props = RootStackScreenProps<'ContactSupport'>;

/** Sends a message to the Welvorra team (POST /api/mobile/contact). */
export function ContactSupportScreen({ navigation }: Props) {
  const { values, errors, sending, setField, submit } = useSupportForm(
    navigation.goBack,
  );

  return (
    <ScreenLayout
      title="Contact support"
      footer={<AppButton title="Send message" loading={sending} onPress={submit} />}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <AppText muted style={styles.intro}>
          Questions about a property, your account or a listing? Send us a
          message and our team will reply by email.
        </AppText>
        <TextField
          label="Name"
          placeholder="Your full name"
          autoCapitalize="words"
          textContentType="name"
          maxLength={LIMITS.name}
          value={values.name}
          errorText={errors.name}
          onChangeText={v => setField('name', v)}
        />
        <TextField
          label="Email"
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="emailAddress"
          maxLength={LIMITS.email}
          value={values.email}
          errorText={errors.email}
          onChangeText={v => setField('email', v)}
        />
        <PhoneField
          label="Phone (optional)"
          countryIso={values.country}
          onChangeCountry={iso => setField('country', iso)}
          value={values.phone}
          errorText={errors.phone}
          onChangeText={v => setField('phone', v)}
        />
        <TextField
          label="Message"
          placeholder="How can we help?"
          multiline
          maxLength={LIMITS.message}
          value={values.message}
          errorText={errors.message}
          onChangeText={v => setField('message', v)}
          style={styles.message}
        />
      </ScrollView>
    </ScreenLayout>
  );
}
