import { MailCheck } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import {
  AppButton,
  AppText,
  AuthLayout,
  HighlightTitle,
  TextField,
  showApiError,
} from '../../components';
import { useCountdown } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { forgotPasswordService } from '../../services/auth.services';
import { useAppTheme } from '../../theme';
import { validateEmail } from '../../utils';
import { styles } from './styles';

type Props = RootStackScreenProps<'ForgotPassword'>;

/** Laravel throttles reset emails to one per minute. */
const RESEND_SECONDS = 60;

/** Emails a reset link; the link opens the website's reset page. */
export function ForgotPasswordScreen({ navigation, route }: Props) {
  const { colors } = useAppTheme();
  const [email, setEmail] = useState(route.params?.email ?? '');
  const [error, setError] = useState<string | undefined>();
  const [sending, setSending] = useState(false);
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const resend = useCountdown();

  const send = async () => {
    const emailError = validateEmail(email);
    setError(emailError);
    if (emailError) {
      return;
    }
    setSending(true);
    try {
      setSentMessage(await forgotPasswordService(email));
      resend.start(RESEND_SECONDS);
    } catch (e) {
      showApiError(e, 'Unable to send a reset link. Please try again.', 'Reset failed');
    } finally {
      setSending(false);
    }
  };

  if (sentMessage) {
    return (
      <AuthLayout
        title={<HighlightTitle text="Check your " highlight="inbox" />}
      >
        <View
          style={[
            styles.sentCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.icon, { backgroundColor: colors.primarySoft }]}>
            <MailCheck size={26} color={colors.primary} strokeWidth={1.8} />
          </View>
          <AppText center>{sentMessage}</AppText>
          <AppText variant="caption" muted center>
            Sent to {email.trim()}. Open the link in the email to choose a new
            password, then sign in here. Check your spam folder if it doesn't
            arrive.
          </AppText>
        </View>
        <AppButton
          title="Back to login"
          onPress={() => navigation.goBack()}
          style={styles.button}
        />
        <Pressable
          accessibilityRole="button"
          disabled={resend.left > 0 || sending}
          onPress={send}
          hitSlop={8}
          style={styles.resend}
        >
          <AppText color={resend.left > 0 ? colors.textMuted : colors.primary}>
            {sending
              ? 'Sending…'
              : resend.left > 0
              ? `Resend link in ${resend.left}s`
              : 'Resend link'}
          </AppText>
        </Pressable>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={<HighlightTitle text="Forgot " highlight="password?" />}
      subtitle="Enter the email you signed up with and we'll send you a link to reset your password."
    >
      <TextField
        placeholder="Email"
        value={email}
        onChangeText={value => {
          setEmail(value);
          setError(undefined);
        }}
        errorText={error}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        maxLength={120}
        returnKeyType="send"
        onSubmitEditing={send}
      />
      <AppButton
        title="Send reset link"
        loading={sending}
        onPress={send}
        style={styles.button}
      />
    </AuthLayout>
  );
}
