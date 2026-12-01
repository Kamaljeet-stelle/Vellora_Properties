import { useCallback } from 'react';
import { Linking, ScrollView } from 'react-native';
import { AppText, ScreenLayout, showToast } from '../../components';
import {
  ConfirmPasswordBox,
  PasskeysCard,
  PasswordCard,
  TwoFactorCard,
} from './components';
import { useChangePassword } from './hooks/useChangePassword';
import { useTwoFactor } from './hooks/useTwoFactor';
import { styles } from './styles';

const WEBSITE_SECURITY_URL = 'https://www.welvorra.com/settings/security';

/** Same as welvorra.com /settings/security: password, 2FA, passkeys. */
export function SecurityScreen() {
  const password = useChangePassword();
  const twoFactor = useTwoFactor();

  const openWebsite = useCallback(() => {
    Linking.openURL(WEBSITE_SECURITY_URL).catch(() =>
      showToast('Open welvorra.com/settings/security in your browser.'),
    );
  }, []);

  return (
    <ScreenLayout title="Security">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <AppText variant="caption" muted>
          Manage your password, two-factor authentication and passkeys.
        </AppText>
        <PasswordCard
          form={password.form}
          errors={password.errors}
          saving={password.saving}
          onChange={password.setField}
          onSave={password.save}
        />
        <TwoFactorCard
          state={twoFactor.state}
          codes={twoFactor.codes}
          busy={twoFactor.busy}
          codeError={twoFactor.codeError}
          passwordPrompt={
            twoFactor.askPassword ? (
              <ConfirmPasswordBox
                busy={twoFactor.busy}
                error={twoFactor.passwordError}
                onSubmit={twoFactor.submitPassword}
                onCancel={twoFactor.cancelPassword}
              />
            ) : null
          }
          onEnable={twoFactor.enable}
          onConfirmCode={twoFactor.confirmCode}
          onCancelSetup={twoFactor.cancelSetup}
          onShowCodes={twoFactor.showCodes}
          onRegenerate={twoFactor.regenerateCodes}
          onDisable={twoFactor.disable}
          onRetry={twoFactor.reload}
        />
        <PasskeysCard onOpenWebsite={openWebsite} />
      </ScrollView>
    </ScreenLayout>
  );
}
