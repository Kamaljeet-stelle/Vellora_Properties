import { API_ENDPOINTS, USE_MOCK_API } from '../constants/apiConstants';
import type { AuthUser } from '../types';
import { network, setAccessToken } from './axiosConfig';
import { mapApiUser, type ApiUser } from './mappers/userMapper';
import { mockDelay } from './mock';

type AuthResponse = { accessToken: string; user: ApiUser };
type AuthResult = { token: string; user: AuthUser };

async function persistAuth(data: AuthResponse): Promise<AuthResult> {
  if (!data?.accessToken || !data?.user?.id) {
    throw new Error('Unexpected response from server.');
  }
  await setAccessToken(data.accessToken);
  return { token: data.accessToken, user: mapApiUser(data.user) };
}

function mockAuth(name: string, email: string): Promise<AuthResponse> {
  return mockDelay(
    {
      accessToken: 'mock-token',
      user: { id: 'u1', name, email: email.trim() },
    },
    700,
  );
}

export async function signInService(email: string, password: string) {
  const data = USE_MOCK_API
    ? await mockAuth(email.split('@')[0] || 'Guest', email)
    : ((await network.post(API_ENDPOINTS.login, {
        email: email.trim(),
        password,
      })) as AuthResponse);
  return persistAuth(data);
}

export async function signUpService(
  name: string,
  email: string,
  password: string,
) {
  const data = USE_MOCK_API
    ? await mockAuth(name.trim(), email)
    : ((await network.post(API_ENDPOINTS.register, {
        name: name.trim(),
        email: email.trim(),
        password,
      })) as AuthResponse);
  return persistAuth(data);
}

export async function sendMagicLinkService(email: string): Promise<string> {
  if (USE_MOCK_API) {
    await mockDelay(null, 600);
  } else {
    await network.post(API_ENDPOINTS.magicLink, { email: email.trim() });
  }
  return `We sent a one-time login link to ${email.trim()}.`;
}

export async function forgotPasswordService(email: string): Promise<string> {
  if (!USE_MOCK_API) {
    await network.post(API_ENDPOINTS.forgotPassword, { email: email.trim() });
  }
  return 'If an account exists for that email, a reset link has been sent.';
}

export async function updateProfileService(user: AuthUser): Promise<AuthUser> {
  if (USE_MOCK_API) {
    return mockDelay(user, 500);
  }
  const data = (await network.put(API_ENDPOINTS.profile, user)) as ApiUser;
  return mapApiUser(data);
}

export async function signOutService() {
  await setAccessToken(null);
}
