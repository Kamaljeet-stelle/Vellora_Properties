import { KeyRound, ShieldCheck } from 'lucide-react-native';
import { useState, type ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import {
  AppButton,
  AppText,
  StatusPill,
  TextField,
} from '../../../components';
import { useAppTheme } from '../../../theme';
import type { PasswordForm } from '../hooks/useChangePassword';
import type { TwoFactorState } from '../hooks/useTwoFactor';
import { styles } from './SecurityCards.styles';

export function Card({
  title,
  subtitle,
  right,
  children,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.head}>
        <View style={styles.headText}>
          <AppText variant="cardTitle">{title}</AppText>
          {subtitle ? (
            <AppText variant="caption" muted>
              {subtitle}
            </AppText>
          ) : null}
        </View>
        {right}
      </View>
      {children}
    </View>
  );
}

type PasswordCardProps = {
  form: PasswordForm;
  errors: Partial<Record<keyof PasswordForm, string>>;
  saving: boolean;
  onChange: (key: keyof PasswordForm, value: string) => void;
  onSave: () => void;
};

export function PasswordCard({
  form,
  errors,
  saving,
  onChange,
  onSave,
}: PasswordCardProps) {
  return (
    <Card
      title="Update password"
      subtitle="Use a long, unique password to keep your account secure."
    >
      <TextField
        label="Current password"
        secureTextEntry
        autoCapitalize="none"
        textContentType="password"
        value={form.current}
        errorText={errors.current}
        onChangeText={v => onChange('current', v)}
      />
      <TextField
        label="New password"
        secureTextEntry
        autoCapitalize="none"
        textContentType="newPassword"
        value={form.next}
        errorText={errors.next}
        onChangeText={v => onChange('next', v)}
      />
      <TextField
        label="Confirm password"
        secureTextEntry
        autoCapitalize="none"
        textContentType="newPassword"
        value={form.confirm}
        errorText={errors.confirm}
        onChangeText={v => onChange('confirm', v)}
      />
      <AppButton
        title={saving ? 'Saving…' : 'Save password'}
        loading={saving}
        onPress={onSave}
      />
    </Card>
  );
}

/** Inline "confirm your password" step that Fortify requires before 2FA changes. */
export function ConfirmPasswordBox({
  busy,
  error,
  onSubmit,
  onCancel,
}: {
  busy: boolean;
  error?: string;
  onSubmit: (password: string) => void;
  onCancel: () => void;
}) {
  const [password, setPassword] = useState('');
  return (
    <View style={styles.inset}>
      <AppText variant="label">Confirm your password</AppText>
      <AppText variant="caption" muted>
        This is a secure area. Please confirm your password before continuing.
      </AppText>
      <TextField
        secureTextEntry
        autoCapitalize="none"
        textContentType="password"
        placeholder="Password"
        value={password}
        errorText={error}
        onChangeText={setPassword}
        onSubmitEditing={() => onSubmit(password)}
      />
      <View style={styles.row}>
        <AppButton
          title="Cancel"
          variant="outline"
          size="sm"
          fullWidth={false}
          onPress={onCancel}
        />
        <AppButton
          title="Confirm"
          size="sm"
          fullWidth={false}
          loading={busy}
          onPress={() => onSubmit(password)}
        />
      </View>
    </View>
  );
}

type TwoFactorCardProps = {
  state: TwoFactorState;
  codes: string[] | null;
  busy: boolean;
  codeError?: string;
  passwordPrompt: ReactNode;
  onEnable: () => void;
  onConfirmCode: (code: string) => void;
  onCancelSetup: () => void;
  onShowCodes: () => void;
  onRegenerate: () => void;
  onDisable: () => void;
  onRetry: () => void;
};

export function TwoFactorCard(p: TwoFactorCardProps) {
  const { colors } = useAppTheme();
  const [code, setCode] = useState('');
  const on = p.state.kind === 'on';

  let body: ReactNode = null;
  if (p.state.kind === 'loading') {
    body = <ActivityIndicator color={colors.primary} />;
  } else if (p.state.kind === 'error') {
    body = (
      <AppButton title="Try again" variant="outline" onPress={p.onRetry} />
    );
  } else if (p.state.kind === 'off') {
    body = (
      <AppButton
        title="Enable two-factor authentication"
        icon={ShieldCheck}
        loading={p.busy}
        onPress={p.onEnable}
      />
    );
  } else if (p.state.kind === 'setup') {
    body = (
      <View style={styles.setup}>
        <AppText variant="caption">
          Scan this QR code with your authenticator app (Google Authenticator,
          1Password, Authy…), then enter the 6-digit code it shows.
        </AppText>
        {p.state.svg ? (
          <View style={styles.qr}>
            <SvgXml xml={p.state.svg} width={180} height={180} />
          </View>
        ) : null}
        {p.state.secretKey ? (
          <AppText variant="caption" muted selectable center>
            Setup key: {p.state.secretKey}
          </AppText>
        ) : null}
        <TextField
          label="Code"
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          errorText={p.codeError}
          onChangeText={setCode}
        />
        <View style={styles.row}>
          <AppButton
            title="Cancel"
            variant="outline"
            size="sm"
            fullWidth={false}
            onPress={p.onCancelSetup}
          />
          <AppButton
            title="Confirm"
            size="sm"
            fullWidth={false}
            loading={p.busy}
            onPress={() => p.onConfirmCode(code)}
          />
        </View>
      </View>
    );
  } else {
    body = (
      <View style={styles.setup}>
        {p.codes ? (
          <View style={styles.inset}>
            <AppText variant="label">Recovery codes</AppText>
            <AppText variant="caption" muted>
              Store these somewhere safe. Each one signs you in once if you lose
              your phone.
            </AppText>
            {p.codes.map(c => (
              <AppText key={c} selectable style={styles.code}>
                {c}
              </AppText>
            ))}
          </View>
        ) : null}
        <View style={styles.row}>
          <AppButton
            title={p.codes ? 'Regenerate codes' : 'Show recovery codes'}
            variant="outline"
            size="sm"
            fullWidth={false}
            disabled={p.busy}
            onPress={p.codes ? p.onRegenerate : p.onShowCodes}
          />
          <AppButton
            title="Turn off"
            variant="outline"
            size="sm"
            fullWidth={false}
            disabled={p.busy}
            onPress={p.onDisable}
          />
        </View>
      </View>
    );
  }

  return (
    <Card
      title="Two-factor authentication"
      subtitle="Ask for a code from your authenticator app when you sign in."
      right={
        p.state.kind === 'loading' || p.state.kind === 'error' ? null : (
          <StatusPill
            status={
              on
                ? { value: 'active', label: 'Enabled' }
                : { value: 'draft', label: 'Disabled' }
            }
          />
        )
      }
    >
      {p.passwordPrompt ?? body}
    </Card>
  );
}

/** Passkeys need WebAuthn, which this app doesn't have yet: manage them on the website. */
export function PasskeysCard({ onOpenWebsite }: { onOpenWebsite: () => void }) {
  return (
    <Card
      title="Passkeys"
      subtitle="Sign in with Face ID, Touch ID or a security key instead of a password. Add and remove passkeys on welvorra.com."
    >
      <AppButton
        title="Manage passkeys on the website"
        icon={KeyRound}
        variant="outline"
        onPress={onOpenWebsite}
      />
    </Card>
  );
}
