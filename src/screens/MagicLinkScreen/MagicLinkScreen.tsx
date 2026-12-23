import { useEffect, useState } from 'react';
import {
  AppButton,
  AuthLayout,
  TextField,
  appAlert,
  showApiError,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import {
  sendMagicLinkService,
  verifyMagicLinkService,
} from '../../services/auth.services';
import { useAppDispatch } from '../../store/hooks';
import { signIn } from '../../store/slices/authSlice';
import { validateEmail } from '../../utils';
import { HighlightTitle } from '../../components';
import { styles } from './styles';

type Props = RootStackScreenProps<'MagicLink'>;

export function MagicLinkScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const token = route.params?.token;
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      return;
    }
    // Links are single-use: drop the token so it is only sent once.
    navigation.setParams({ token: undefined });
    setLoading(true);
    verifyMagicLinkService(token)
      .then(result => {
        dispatch(signIn(result));
        navigation.popTo('MainTabs');
      })
      .catch(e =>
        showApiError(e, 'Unable to log in with this link.', 'Login failed'),
      )
      .finally(() => setLoading(false));
  }, [token, dispatch, navigation]);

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
      showApiError(e, 'Unable to send the link. Please try again.');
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
