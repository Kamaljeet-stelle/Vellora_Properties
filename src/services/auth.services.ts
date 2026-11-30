import { API_ENDPOINTS, USE_MOCK_AUTH } from '../constants/apiConstants';
import type { AuthUser } from '../types';
import { fetchMeService } from './account.services';
import { getXsrfToken, network, setAccessToken } from './axiosConfig';
import { mapApiUser } from './mappers/userMapper';
import { mockDelay } from './mock';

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
 * axios interceptor from the XSRF-TOKEN cookie that GET /login sets).
 * Retries once with a fresh token on 419 (expired / mismatched).
 */
async function authPost<T>(url: string, body?: object): Promise<T> {
  if (!getXsrfToken()) {
    await network.get(API_ENDPOINTS.login);
  }
  try {
    return (await network.post(url, body ?? {})) as T;
  } catch (e) {
    if ((e as ApiError)?.status !== 419) {
      throw e;
    }
    await network.get(API_ENDPOINTS.login);
    return (await network.post(url, body ?? {})) as T;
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
  // Start from a fresh XSRF token; one left from an earlier session gives 419.
  await network.get(API_ENDPOINTS.login);
  const data = await authPost<{ two_factor?: boolean }>(API_ENDPOINTS.login, {
    email: email.trim(),
    password,
    remember: true,
  });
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
  await authPost(
    API_ENDPOINTS.twoFactorChallenge,
    input.recoveryCode
      ? { recovery_code: input.recoveryCode.trim() }
      : { code: input.code?.trim() },
  );
  return startSession();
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
  await network.get(API_ENDPOINTS.login);
  await authPost(API_ENDPOINTS.register, {
    name: name.trim(),
    email: email.trim(),
    password,
    password_confirmation: password,
    role,
  });
  return startSession();
}

/** Not in the API docs: there is no magic-link route yet. */
export async function sendMagicLinkService(email: string): Promise<string> {
  if (!USE_MOCK_AUTH) {
    throw new Error(
      'One-time login links are not available yet. Please sign in with your password.',
    );
  }
  await mockDelay(null, 600);
  return `We sent a one-time login link to ${email.trim()}.`;
}

export async function forgotPasswordService(email: string): Promise<string> {
  const fallback =
    'If an account exists for that email, a reset link has been sent.';
  if (USE_MOCK_AUTH) {
    return fallback;
  }
  const data = await authPost<{ message?: string }>(
    API_ENDPOINTS.forgotPassword,
    { email: email.trim() },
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

/** The mobile API has no profile-update endpoint (GET /me only): saved locally. */
export async function updateProfileService(user: AuthUser): Promise<AuthUser> {
  return mockDelay(user, 500);
}

/** Ends the server session (best effort) and clears the local marker. */
export async function signOutService() {
  if (!USE_MOCK_AUTH) {
    try {
      await authPost(API_ENDPOINTS.logout);
    } catch {
      // Already expired or offline: signing out locally is enough.
    }
  }
  await setAccessToken(null);
}
