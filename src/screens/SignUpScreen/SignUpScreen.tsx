import { useMemo, useState } from 'react';
import { View } from 'react-native';
import {
  AppButton,
  AppText,
  AuthLayout,
  SegmentedControl,
  TextField,
  showApiError,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import {
  signUpService,
  type AccountRole,
} from '../../services/auth.services';
import { useAppDispatch } from '../../store/hooks';
import { signIn } from '../../store/slices/authSlice';
import { useAppTheme } from '../../theme';
import { hasErrors, type FieldErrors } from '../../utils';
import { PasswordRules } from './components';
import {
  DEFAULT_ROLE,
  EMPTY_SIGN_UP,
  ROLE_OPTIONS,
  getPasswordRuleStates,
  validateSignUp,
  type SignUpField,
  type SignUpValues,
} from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'SignUp'>;

export function SignUpScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { colors } = useAppTheme();
  const [values, setValues] = useState<SignUpValues>(EMPTY_SIGN_UP);
  const [role, setRole] = useState<AccountRole>(DEFAULT_ROLE);
  const [errors, setErrors] = useState<FieldErrors<SignUpField>>({});
  const [loading, setLoading] = useState(false);
  const rules = useMemo(
    () => getPasswordRuleStates(values.password),
    [values.password],
  );

  const setField = (field: SignUpField) => (text: string) => {
    setValues(prev => ({ ...prev, [field]: text }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = async () => {
    const next = validateSignUp(values);
    setErrors(next);
    if (hasErrors(next)) {
      return;
    }
    setLoading(true);
    try {
      const result = await signUpService(
        values.name,
        values.email,
        values.password,
        role,
      );
      dispatch(signIn(result));
      navigation.navigate('MainTabs');
    } catch (e) {
      showApiError(
        e,
        'Unable to create your account. Please try again.',
        'Sign up failed',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign Up"
      footer={
        <View style={styles.footer}>
          <AppButton title="Sign Up" loading={loading} onPress={onSubmit} />
        </View>
      }
    >
      <TextField
        placeholder="Name"
        value={values.name}
        onChangeText={setField('name')}
        errorText={errors.name}
        autoComplete="name"
        textContentType="name"
      />
      <TextField
        placeholder="Email"
        value={values.email}
        onChangeText={setField('email')}
        errorText={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
      />
      <View style={styles.roleGroup}>
        <AppText variant="label" style={styles.roleLabel}>
          I want to register as
        </AppText>
        <SegmentedControl
          options={ROLE_OPTIONS}
          value={role}
          onChange={setRole}
        />
      </View>
      <TextField
        placeholder="Password"
        value={values.password}
        onChangeText={setField('password')}
        errorText={errors.password}
        secureTextEntry
        autoCapitalize="none"
        textContentType="newPassword"
      />
      <TextField
        placeholder="Confirm Password"
        value={values.confirm}
        onChangeText={setField('confirm')}
        errorText={errors.confirm}
        secureTextEntry
        autoCapitalize="none"
        textContentType="newPassword"
      />
      <PasswordRules rules={rules} />

      <AppText variant="caption" style={styles.required}>
        All fields are required
      </AppText>
      <AppText variant="caption" muted>
        I have read and agree to welvorra.com{' '}
        <AppText
          variant="caption"
          accessibilityRole="link"
          color={colors.primary}
          style={styles.link}
          onPress={() => navigation.navigate('Legal', { kind: 'terms' })}
        >
          Terms and Conditions.
        </AppText>
      </AppText>
    </AuthLayout>
  );
}
