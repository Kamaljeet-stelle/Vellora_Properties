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
  twoFactorChallengeService,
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
  // Shown when POST /login answers { two_factor: true }.
  const [needsCode, setNeedsCode] = useState(false);
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | undefined>();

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
      if (result.twoFactor) {
        setNeedsCode(true);
        return;
      }
      dispatch(signIn({ user: result.user, token: result.token }));
      navigation.navigate('MainTabs');
    } catch (e) {
      setFormError(
        getApiErrorMessage(e, 'Unable to sign in. Please try again.'),
      );
    } finally {
      setLoading(false);
    }
  };

  const onVerifyCode = async () => {
    const value = code.trim();
    if (!value) {
      setCodeError('Enter the code from your authenticator app');
      return;
    }
    setLoading(true);
    setFormError(null);
    try {
      // 6 digits = authenticator code; anything else = a recovery code.
      const result = await twoFactorChallengeService(
        /^\d{6}$/.test(value) ? { code: value } : { recoveryCode: value },
      );
      dispatch(signIn(result));
      navigation.navigate('MainTabs');
    } catch (e) {
      setFormError(getApiErrorMessage(e, 'That code did not work.'));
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
      title={<HighlightTitle text="Welcome to " highlight="Welvorra" />}
      footer={
        <AuthFooterLink
          prompt="Need an account?"
          action="Sign Up"
          onPress={() => navigation.navigate('SignUp')}
        />
      }
    >
      {needsCode ? (
        <>
          <AppText muted>
            Enter the 6-digit code from your authenticator app, or a recovery
            code.
          </AppText>
          <TextField
            placeholder="Authentication code"
            value={code}
            onChangeText={value => {
              setCode(value);
              setCodeError(undefined);
              setFormError(null);
            }}
            errorText={codeError}
            autoCapitalize="none"
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            onSubmitEditing={onVerifyCode}
          />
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
            title="Verify"
            loading={loading}
            onPress={onVerifyCode}
            style={styles.login}
          />
          <AppButton
            title="Back"
            variant="outline"
            onPress={() => {
              setNeedsCode(false);
              setCode('');
              setFormError(null);
            }}
          />
        </>
      ) : (
        <>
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
        </>
      )}
    </AuthLayout>
  );
}
