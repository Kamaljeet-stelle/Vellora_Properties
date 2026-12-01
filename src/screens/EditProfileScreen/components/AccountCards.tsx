import { View } from 'react-native';
import { AppButton, AppText, TextField } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './AccountCards.styles';

/** "Your email address is unverified." + resend link (website parity). */
export function VerifyEmailNotice({
  sending,
  onResend,
}: {
  sending: boolean;
  onResend: () => void;
}) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <AppText variant="caption">Your email address is unverified.</AppText>
      <AppButton
        title={sending ? 'Sending…' : 'Resend verification email'}
        variant="outline"
        size="sm"
        fullWidth={false}
        disabled={sending}
        onPress={onResend}
      />
    </View>
  );
}

type DeleteAccountCardProps = {
  password: string;
  onChangePassword: (value: string) => void;
  error?: string;
  deleting: boolean;
  onDelete: () => void;
};

/** Website "Delete account" form: password, then a permanent delete. */
export function DeleteAccountCard({
  password,
  onChangePassword,
  error,
  deleting,
  onDelete,
}: DeleteAccountCardProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        styles.danger,
        { backgroundColor: colors.surface, borderColor: colors.danger },
      ]}
    >
      <AppText variant="cardTitle" color={colors.danger}>
        Delete account
      </AppText>
      <AppText variant="caption" muted>
        This permanently removes your account and saved data. Enter your
        password to confirm.
      </AppText>
      <TextField
        label="Password"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        value={password}
        errorText={error}
        onChangeText={onChangePassword}
      />
      <AppButton
        title={deleting ? 'Deleting…' : 'Delete account'}
        variant="outline"
        loading={deleting}
        onPress={onDelete}
      />
    </View>
  );
}
