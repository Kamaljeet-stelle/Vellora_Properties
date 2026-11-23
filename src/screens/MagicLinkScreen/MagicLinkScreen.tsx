import { useState } from 'react';
import { AppButton, AuthLayout, TextField, appAlert } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { getApiErrorMessage } from '../../services/apiError';
import { sendMagicLinkService } from '../../services/auth.services';
import { validateEmail } from '../../utils';
import { HighlightTitle } from '../../components';
import { styles } from './styles';

type Props = RootStackScreenProps<'MagicLink'>;

export function MagicLinkScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    const emailError = validateEmail(email);
    setError(emailError);
    if (emailError) {
      return;
    }
    setLoading(true);
    try {
      const message = await sendMagicLinkService(email);
      appAlert('Check your inbox', message, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      setError(
        getApiErrorMessage(e, 'Unable to send the link. Please try again.'),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={<HighlightTitle text="Login with a " highlight="one-time link" />}
      subtitle="Enter your email and we'll send you a one-time link"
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
        autoComplete="email"
        textContentType="emailAddress"
        onSubmitEditing={onSubmit}
      />
      <AppButton
        title="Login"
        loading={loading}
        onPress={onSubmit}
        style={styles.button}
      />
    </AuthLayout>
  );
}
