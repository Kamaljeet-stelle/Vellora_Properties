import { useState } from 'react';
import { Pressable, View } from 'react-native';
import {
  AppButton,
  AppText,
  AuthLayout,
  HighlightTitle,
  PhoneField,
  TextField,
  showApiError,
  showToast,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import {
  sendWhatsAppCodeService,
  verifyWhatsAppCodeService,
} from '../../services/auth.services';
import { useAppDispatch } from '../../store/hooks';
import { signIn } from '../../store/slices/authSlice';
import { useAppTheme } from '../../theme';
import { DEFAULT_COUNTRY } from '../../utils/phone';
import {
  CODE_LENGTH,
  RESEND_SECONDS,
  toE164,
  validateCode,
  validateLocalNumber,
} from './data';
import { useCountdown } from '../../hooks';
import { styles } from './styles';

type Props = RootStackScreenProps<'WhatsAppLogin'>;

/** Sign in with a one-time code sent to the user's WhatsApp. */
export function WhatsAppLoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { colors } = useAppTheme();
  const [country, setCountry] = useState(DEFAULT_COUNTRY.iso);
  const [number, setNumber] = useState('');
  const [code, setCode] = useState('');
  // E.164 number the code was sent to; set = step 2 (enter the code).
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const resend = useCountdown();

  const sendCode = async () => {
    const numberError = validateLocalNumber(number, country);
    setError(numberError);
    if (numberError) {
      return;
    }
    const phone = toE164(country, number);
    setLoading(true);
    try {
      const message = await sendWhatsAppCodeService(phone);
      showToast(message, { type: 'success' });
      setSentTo(phone);
      setCode('');
      resend.start(RESEND_SECONDS);
    } catch (e) {
      showApiError(e, 'Unable to send the code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const verify = async () => {
    if (!sentTo) {
      return;
    }
    const codeError = validateCode(code);
    setError(codeError);
    if (codeError) {
      return;
    }
    setLoading(true);
    try {
      const result = await verifyWhatsAppCodeService(sentTo, code);
      dispatch(signIn(result));
      navigation.navigate('MainTabs');
    } catch (e) {
      showApiError(e, 'That code did not work. Please try again.', 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const changeNumber = () => {
    setSentTo(null);
    setCode('');
    setError(undefined);
  };

  if (!sentTo) {
    return (
      <AuthLayout
        title={<HighlightTitle text="Continue with " highlight="WhatsApp" />}
        subtitle="We'll send a one-time code to your WhatsApp"
      >
        <PhoneField
          placeholder="WhatsApp number"
          countryIso={country}
          onChangeCountry={iso => {
            setCountry(iso);
            setError(undefined);
          }}
          value={number}
          onChangeText={value => {
            setNumber(value);
            setError(undefined);
          }}
          errorText={error}
          onSubmitEditing={sendCode}
        />
        <AppButton
          title="Send code"
          variant="whatsapp"
          loading={loading}
          onPress={sendCode}
          style={styles.button}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={<HighlightTitle text="Enter your " highlight="code" />}
      subtitle={`We sent a ${CODE_LENGTH}-digit code to ${sentTo} on WhatsApp`}
    >
      <TextField
        placeholder={'•'.repeat(CODE_LENGTH)}
        value={code}
        onChangeText={value => {
          setCode(value.replace(/\D/g, '').slice(0, CODE_LENGTH));
          setError(undefined);
        }}
        errorText={error}
        keyboardType="number-pad"
        autoComplete="one-time-code"
        textContentType="oneTimeCode"
        maxLength={CODE_LENGTH}
        style={styles.code}
        autoFocus
        onSubmitEditing={verify}
      />
      <AppButton
        title="Verify and continue"
        loading={loading}
        onPress={verify}
        style={styles.button}
      />
      <View style={styles.links}>
        <Pressable accessibilityRole="button" hitSlop={8} onPress={changeNumber}>
          <AppText color={colors.primary}>Change number</AppText>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          disabled={resend.left > 0 || loading}
          onPress={sendCode}
        >
          <AppText color={resend.left > 0 ? colors.textMuted : colors.primary}>
            {resend.left > 0 ? `Resend in ${resend.left}s` : 'Resend code'}
          </AppText>
        </Pressable>
      </View>
    </AuthLayout>
  );
}
