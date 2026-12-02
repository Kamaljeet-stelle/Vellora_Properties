import { Platform } from 'react-native';
import { API_ENDPOINTS, USE_MOCK_AUTH } from '../constants/apiConstants';
import type { AuthUser } from '../types';
import { fetchMeService } from './account.services';
import {
  clearSessionCookies,
  getXsrfToken,
  isSessionActive,
  network,
  setAccessToken,
} from './axiosConfig';
import {
  deleteAccountService,
  updateProfileOnServerService,
} from './settings.services';
import { mapApiUser, type ApiUser } from './mappers/userMapper';
import { mockDelay } from './mock';
import {
  signOutOfSocialProviders,
  type SocialCredential,
} from './socialProviders';

/** Stored as the signed-in marker; the real session is the cookie. */
const SESSION_MARKER = 'session';

type AuthResult = { token: string; user: AuthUser };
export type SignInResult =
  | ({ twoFactor: false } & AuthResult)
  | { twoFactor: true };
export type AccountRole = 'buyer' | 'owner' | 'agent';

type ApiError = { status?: number };

/**
 * POST to a website auth route with the X-XSRF-TOKEN header (added by the
 * axios interceptor from the XSRF-TOKEN cookie). `tokenUrl` is the GET that
 * issues that cookie: GET /register for sign-up, GET /login otherwise (any
 * web page sets it; the /api/mobile routes do not).
 * Retries once with a fresh token on 419 (expired / mismatched).
 */
async function authPost<T>(
  url: string,
  body?: object,
  tokenUrl: string = API_ENDPOINTS.login,
): Promise<T> {
  if (!getXsrfToken()) {
    await network.get(tokenUrl);
  }
  try {
    return (await network.post(url, body ?? {})) as T;
  } catch (e) {
    if ((e as ApiError)?.status !== 419) {
      throw e;
    }
    await network.get(tokenUrl);
    return (await network.post(url, body ?? {})) as T;
  }
}

/**
 * The backend answers a successful login/register with a 302 to
 * http://www.welvorra.com (plain http, outside /backend-api). iOS blocks that
 * redirect (App Transport Security), so axios reports "Network Error" even
 * though the request succeeded and the session cookie was already stored.
 * This posts and reports `redirected: true` for a no-response failure, so the
 * caller can confirm the session with GET /me instead of failing.
 */
async function authPostAllowRedirect<T>(
  url: string,
  body?: object,
  tokenUrl?: string,
): Promise<{ data?: T; redirected: boolean; error?: unknown }> {
  try {
    return { data: await authPost<T>(url, body, tokenUrl), redirected: false };
  } catch (e) {
    if ((e as ApiError)?.status == null) {
      return { redirected: true, error: e };
    }
    throw e;
  }
}

/** After a redirected auth POST: the session if /me confirms it, else the original error. */
async function confirmSessionOrThrow(error: unknown): Promise<AuthResult> {
  try {
    return await startSession();
  } catch {
    throw error;
  }
}

/** After login/register: mark the session and read the profile. */
async function startSession(): Promise<AuthResult> {
  await setAccessToken(SESSION_MARKER);
  const user = await fetchMeService();
  if (!user) {
    await setAccessToken(null);
    throw new Error('Signed in, but the profile could not be loaded.');
  }
  return { token: SESSION_MARKER, user };
}

async function mockAuth(name: string, email: string): Promise<AuthResult> {
  const result = await mockDelay(
    {
      token: 'mock-token',
      user: mapApiUser({ id: 'u1', name, email: email.trim() }),
    },
    700,
  );
  await setAccessToken(result.token);
  return result;
}

export async function signInService(
  email: string,
  password: string,
): Promise<SignInResult> {
  if (USE_MOCK_AUTH) {
    const result = await mockAuth(email.split('@')[0] || 'Guest', email);
    return { twoFactor: false, ...result };
  }
  // Drop any leftover session (it makes the guest-only login route redirect),
  // then take a fresh XSRF token; a stale one gives 419.
  await clearSessionCookies();
  await network.get(API_ENDPOINTS.login);
  const { data, redirected, error } = await authPostAllowRedirect<{
    two_factor?: boolean;
  }>(API_ENDPOINTS.login, {
    email: email.trim(),
    password,
    remember: true,
  });
  if (redirected) {
    return { twoFactor: false, ...(await confirmSessionOrThrow(error)) };
  }
  if (data?.two_factor) {
    return { twoFactor: true };
  }
  return { twoFactor: false, ...(await startSession()) };
}

/** Second step when POST /login answered { two_factor: true }. */
export async function twoFactorChallengeService(input: {
  code?: string;
  recoveryCode?: string;
}): Promise<AuthResult> {
  const { redirected, error } = await authPostAllowRedirect(
    API_ENDPOINTS.twoFactorChallenge,
    input.recoveryCode
      ? { recovery_code: input.recoveryCode.trim() }
      : { code: input.code?.trim() },
  );
  return redirected ? confirmSessionOrThrow(error) : startSession();
}

export async function signUpService(
  name: string,
  email: string,
  password: string,
  role: AccountRole = 'buyer',
): Promise<AuthResult> {
  if (USE_MOCK_AUTH) {
    return mockAuth(name.trim(), email);
  }
  // Only register routes: a leftover session would make POST /register
  // redirect, so clear it, then GET /register issues the XSRF token.
  await clearSessionCookies();
  const { data, redirected, error } = await authPostAllowRedirect<{
    data?: ApiUser;
  }>(API_ENDPOINTS.register, {
    name: name.trim(),
    email: email.trim(),
    password,
    password_confirmation: password,
    role,
  });
  if (redirected) {
    return confirmSessionOrThrow(error);
  }
  // 201 { redirect, data: user }: the new user comes back with the response.
  if (data?.data?.id != null) {
    await setAccessToken(SESSION_MARKER);
    return { token: SESSION_MARKER, user: mapApiUser(data.data) };
  }
  return startSession();
}

/**
 * The social / WhatsApp / one-time-link routes don't exist on the backend yet
 * (404). Turn that into a clear message instead of "Not Found".
 */
function notAvailableYet(e: unknown, feature: string): never {
  if ((e as ApiError)?.status === 404) {
    throw new Error(
      `${feature} isn't available yet. Please continue with email for now.`,
    );
  }
  throw e;
}

type SessionResponse = { user?: ApiUser; data?: ApiUser };

/**
 * POST to a sign-in route that, like POST /login, starts the cookie session.
 * Uses the user from the response when there is one, otherwise GET /me.
 */
async function startSessionWith(
  url: string,
  body: object,
  feature: string,
): Promise<AuthResult> {
  await clearSessionCookies();
  let result;
  try {
    result = await authPostAllowRedirect<SessionResponse>(url, body);
  } catch (e) {
    notAvailableYet(e, feature);
  }
  const { data, redirected, error } = result;
  if (redirected) {
    return confirmSessionOrThrow(error);
  }
  const user = data?.user ?? data?.data;
  if (user?.id != null) {
    await setAccessToken(SESSION_MARKER);
    return { token: SESSION_MARKER, user: mapApiUser(user) };
  }
  return startSession();
}

/** Apple / Facebook: send the provider's token, the server signs the user in. */
export async function socialSignInService(
  credential: SocialCredential,
  role: AccountRole = 'buyer',
): Promise<AuthResult> {
  const label = credential.provider === 'apple' ? 'Apple' : 'Facebook';
  return startSessionWith(
    API_ENDPOINTS.socialLogin,
    { ...credential, role, device_name: Platform.OS },
    `Sign in with ${label}`,
  );
}

/** Step 1 of WhatsApp sign-in: the server sends a code to this number. */
export async function sendWhatsAppCodeService(phone: string): Promise<string> {
  try {
    const data = await authPost<{ message?: string }>(
      API_ENDPOINTS.whatsappSendCode,
      { phone },
    );
    return data?.message ?? `We sent a code to ${phone} on WhatsApp.`;
  } catch (e) {
    notAvailableYet(e, 'Sign in with WhatsApp');
  }
}

/** Step 2 of WhatsApp sign-in: the code starts the session. */
export function verifyWhatsAppCodeService(
  phone: string,
  code: string,
): Promise<AuthResult> {
  return startSessionWith(
    API_ENDPOINTS.whatsappVerify,
    { phone, code: code.trim(), device_name: Platform.OS },
    'Sign in with WhatsApp',
  );
}

/** Emails a one-time sign-in link. */
export async function sendMagicLinkService(email: string): Promise<string> {
  if (USE_MOCK_AUTH) {
    await mockDelay(null, 600);
    return `We sent a one-time login link to ${email.trim()}.`;
  }
  try {
    const data = await authPost<{ message?: string }>(API_ENDPOINTS.magicLink, {
      email: email.trim(),
    });
    return data?.message ?? `We sent a one-time login link to ${email.trim()}.`;
  } catch (e) {
    notAvailableYet(e, 'One-time login links');
  }
}

/**
 * Emails a password reset link (POST /forgot-password, a guest-only route).
 * A leftover session would make it redirect, so it is cleared first, like
 * login. Laravel answers 200 { message } for JSON, or a redirect that iOS
 * blocks ("no response") which still means the email was sent.
 */
export async function forgotPasswordService(email: string): Promise<string> {
  const fallback =
    'If an account exists for that email, we have sent a password reset link.';
  if (USE_MOCK_AUTH) {
    return fallback;
  }
  await clearSessionCookies();
  const { data } = await authPostAllowRedirect<{ message?: string }>(
    API_ENDPOINTS.forgotPassword,
    { email: email.trim() },
    API_ENDPOINTS.forgotPassword,
  );
  return data?.message ?? fallback;
}

/** Sets a new password with the token from the reset email. */
export async function resetPasswordService(input: {
  token: string;
  email: string;
  password: string;
}): Promise<string> {
  const data = await authPost<{ message?: string }>(
    API_ENDPOINTS.resetPassword,
    {
      token: input.token,
      email: input.email.trim(),
      password: input.password,
      password_confirmation: input.password,
    },
  );
  return data?.message ?? 'Your password has been reset.';
}

export async function resendVerificationService(): Promise<string> {
  const data = await authPost<{ message?: string }>(
    API_ENDPOINTS.resendVerification,
  );
  return data?.message ?? 'A new verification link has been sent.';
}

/**
 * Name and email are saved on the server (PATCH /settings/profile, same as the
 * website). Phone has no server field, so it stays on the device.
 */
export async function updateProfileService(user: AuthUser): Promise<AuthUser> {
  if (USE_MOCK_AUTH || !isSessionActive()) {
    return mockDelay(user, 500);
  }
  await updateProfileOnServerService({ name: user.name, email: user.email });
  // Changing the email unverifies it until the new address is confirmed.
  const fresh = await fetchMeService().catch(() => null);
  return fresh ? { ...fresh, phone: user.phone } : user;
}

/** Deletes the account on the server (needs the password), then signs out locally. */
export async function deleteAccountAndSignOutService(password: string) {
  await deleteAccountService(password);
  await clearSessionCookies();
  await setAccessToken(null);
}

/** Ends the server session (best effort) and clears the local marker. */
export async function signOutService() {
  if (!USE_MOCK_AUTH) {
    try {
      await authPost(API_ENDPOINTS.logout);
    } catch {
      // Already expired, offline or redirected: signing out locally is enough.
    }
    await clearSessionCookies();
  }
  signOutOfSocialProviders();
  await setAccessToken(null);
}
