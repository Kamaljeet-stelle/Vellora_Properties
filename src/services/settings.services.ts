import { SETTINGS_ROUTES } from '../constants/apiConstants';
import { getPage, webGet, webWrite } from './webRoutes';

/*
 * Account settings, same as welvorra.com /settings/profile and /settings/security.
 * 2FA uses Laravel Fortify: those routes answer 423 until the password is
 * confirmed with confirmPasswordService (valid for a few hours).
 */

export type SecurityStatus = {
  twoFactorEnabled: boolean;
  emailVerified: boolean;
  mustVerifyEmail: boolean;
};

type PageUser = {
  email_verified_at?: string | null;
  two_factor_confirmed_at?: string | null;
};

/** Reads 2FA / verification state from the profile page's signed-in user. */
export async function fetchSecurityStatusService(): Promise<SecurityStatus> {
  const p = await getPage<{
    auth?: { user?: PageUser | null };
    mustVerifyEmail?: boolean;
  }>(SETTINGS_ROUTES.profile);
  const u = p.auth?.user ?? {};
  return {
    twoFactorEnabled: !!u.two_factor_confirmed_at,
    emailVerified: !!u.email_verified_at,
    mustVerifyEmail: !!p.mustVerifyEmail,
  };
}

// Profile

export async function updateProfileOnServerService(input: {
  name: string;
  email: string;
}) {
  await webWrite(SETTINGS_ROUTES.profile, {
    _method: 'PATCH',
    name: input.name.trim(),
    email: input.email.trim(),
  });
}

/** Permanently deletes the account; 422 { password } when the password is wrong. */
export async function deleteAccountService(password: string) {
  await webWrite(SETTINGS_ROUTES.profile, { _method: 'DELETE', password });
}

// Password

export async function changePasswordService(input: {
  currentPassword: string;
  password: string;
  confirmation: string;
}) {
  await webWrite(SETTINGS_ROUTES.password, {
    _method: 'PUT',
    current_password: input.currentPassword,
    password: input.password,
    password_confirmation: input.confirmation,
  });
}

/** Unlocks the 2FA routes for a while (Fortify "password.confirm"). */
export async function confirmPasswordService(password: string) {
  await webWrite(SETTINGS_ROUTES.confirmPassword, { password });
}

// Two-factor authentication

/** Step 1: creates a secret; 2FA is active only after confirmTwoFactorService. */
export async function enableTwoFactorService() {
  await webWrite(SETTINGS_ROUTES.twoFactor);
}

/** Step 2: QR code (SVG markup) and the text key for manual entry. */
export async function fetchTwoFactorSetupService(): Promise<{
  svg: string;
  secretKey?: string;
}> {
  const [qr, secret] = await Promise.all([
    webGet<{ svg?: string }>(SETTINGS_ROUTES.twoFactorQr),
    webGet<{ secretKey?: string }>(SETTINGS_ROUTES.twoFactorSecret).catch(
      () => ({} as { secretKey?: string }),
    ),
  ]);
  return { svg: qr?.svg ?? '', secretKey: secret?.secretKey };
}

/** Step 3: the 6-digit code from the authenticator app. */
export async function confirmTwoFactorService(code: string) {
  await webWrite(SETTINGS_ROUTES.twoFactorConfirm, { code: code.trim() });
}

export async function disableTwoFactorService() {
  await webWrite(SETTINGS_ROUTES.twoFactor, { _method: 'DELETE' });
}

export async function fetchRecoveryCodesService(): Promise<string[]> {
  const codes = await webGet<string[] | { data?: string[] }>(
    SETTINGS_ROUTES.recoveryCodes,
  );
  return Array.isArray(codes) ? codes : codes?.data ?? [];
}

export async function regenerateRecoveryCodesService(): Promise<string[]> {
  await webWrite(SETTINGS_ROUTES.recoveryCodes);
  return fetchRecoveryCodesService();
}
