import { Link } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import {
  AppButton,
  AppText,
  AuthLayout,
  TextField,
  appAlert,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { getApiErrorMessage } from '../../services/apiError';
import {
  forgotPasswordService,
  signInService,
} from '../../services/auth.services';
import { useAppDispatch } from '../../store/hooks';
import { signIn } from '../../store/slices/authSlice';
import { useAppTheme } from '../../theme';
import { AuthFooterLink, HighlightTitle, OrDivider } from '../../components';
import {
  hasErrors,
  validateEmail,
  validateSignIn,
  type FieldErrors,
  type SignInField,
} from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'SignIn'>;

export function SignInScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { colors } = useAppTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors<SignInField>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);

  const clearError = (field: SignInField) => {
    setErrors(prev => ({ ...prev, [field]: undefined }));
    setFormError(null);
  };

  const onSubmit = async () => {
    const next = validateSignIn(email, password);
    setErrors(next);
    if (hasErrors(next)) {
      return;
    }
    setLoading(true);
    setFormError(null);
    try {
      const result = await signInService(email, password);
      dispatch(signIn(result));
      navigation.navigate('MainTabs');
    } catch (e) {
      setFormError(
        getApiErrorMessage(e, 'Unable to sign in. Please try again.'),
      );
    } finally {
      setLoading(false);
    }
  };

  const onForgotPassword = async () => {
    const emailError = validateEmail(email);
    if (emailError) {
      setErrors(prev => ({ ...prev, email: emailError }));
      return;
    }
    setResetting(true);
    try {
      appAlert('Check your inbox', await forgotPasswordService(email));
    } catch (e) {
      appAlert(
        'Reset failed',
        getApiErrorMessage(e, 'Unable to send a reset link.'),
      );
    } finally {
      setResetting(false);
    }
  };

  return (
    <AuthLayout
      title={<HighlightTitle text="Welcome to " highlight="Vellora" />}
      footer={
        <AuthFooterLink
          prompt="Need an account?"
          action="Sign Up"
          onPress={() => navigation.navigate('SignUp')}
        />
      }
    >
      <TextField
        placeholder="Email"
        value={email}
        onChangeText={value => {
          setEmail(value);
          clearError('email');
        }}
        errorText={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
      />
      <TextField
        placeholder="Password"
        value={password}
        onChangeText={value => {
          setPassword(value);
          clearError('password');
        }}
        errorText={errors.password}
        secureTextEntry
        autoCapitalize="none"
        textContentType="password"
        onSubmitEditing={onSubmit}
      />
      <Pressable
        accessibilityRole="button"
        disabled={resetting}
        hitSlop={8}
        onPress={onForgotPassword}
        style={styles.forgot}
      >
        <AppText color={colors.primary}>
          {resetting ? 'Sending…' : 'Forgot Password?'}
        </AppText>
      </Pressable>

      {formError ? (
        <AppText
          variant="caption"
          color={colors.danger}
          center
          style={styles.formError}
        >
          {formError}
        </AppText>
      ) : null}
      <AppButton
        title="Login"
        loading={loading}
        onPress={onSubmit}
        style={styles.login}
      />
      <OrDivider />

      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <AppText color={colors.primary}>
          Try the new password free login
        </AppText>
        <AppButton
          title="Login with a one time link"
          variant="outline"
          icon={Link}
          onPress={() => navigation.navigate('MagicLink')}
          style={styles.cardButton}
        />
      </View>
    </AuthLayout>
  );
}
