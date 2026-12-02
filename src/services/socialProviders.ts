import { appleAuth } from '@invertase/react-native-apple-authentication';
import { Platform } from 'react-native';
import {
  AccessToken,
  AuthenticationToken,
  LoginManager,
  Settings,
} from 'react-native-fbsdk-next';
import { SOCIAL_AUTH } from '../constants/apiConstants';

export type SocialProvider = 'apple' | 'facebook';

/** What the app sends to POST /api/mobile/auth/social. */
export type SocialCredential = {
  provider: SocialProvider;
  /** Apple identity token (JWT) or Facebook Limited Login token (JWT, iOS). */
  id_token?: string;
  /** Facebook Graph access token (classic login). */
  access_token?: string;
  /** Apple one-time authorization code (lets the server fetch refresh tokens). */
  authorization_code?: string;
  /** Apple sends the name and email only on the very first sign-in. */
  name?: string;
  email?: string;
};

/** Thrown when the user closes the Apple / Facebook sheet. Not an error to show. */
export class SocialSignInCancelled extends Error {
  constructor() {
    super('Sign-in cancelled');
    this.name = 'SocialSignInCancelled';
  }
}

export const isAppleSignInAvailable = () =>
  SOCIAL_AUTH.appleEnabled && Platform.OS === 'ios' && appleAuth.isSupported;

export async function getAppleCredential(): Promise<SocialCredential> {
  let response;
  try {
    response = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
    });
  } catch (e) {
    const code = (e as { code?: string })?.code;
    if (code === appleAuth.Error.CANCELED) {
      throw new SocialSignInCancelled();
    }
    // 1000 (unknown): no Apple Account on the device, or the sheet was closed
    // from the "Sign in to your Apple Account" prompt.
    if (code === appleAuth.Error.UNKNOWN) {
      throw new Error(
        'Sign in to your Apple Account in Settings, then try again.',
      );
    }
    throw new Error('Sign in with Apple failed. Please try again.');
  }
  if (!response.identityToken) {
    throw new Error('Apple did not return a sign-in token. Please try again.');
  }
  const name = [response.fullName?.givenName, response.fullName?.familyName]
    .filter(Boolean)
    .join(' ');
  return {
    provider: 'apple',
    id_token: response.identityToken,
    authorization_code: response.authorizationCode ?? undefined,
    name: name || undefined,
    email: response.email ?? undefined,
  };
}

let facebookReady = false;

export async function getFacebookCredential(): Promise<SocialCredential> {
  if (!SOCIAL_AUTH.facebookEnabled) {
    throw new Error(
      'Facebook sign-in is not set up yet. Please continue with email.',
    );
  }
  if (!facebookReady) {
    Settings.initializeSDK();
    facebookReady = true;
  }
  // Start clean so a previous user's token is never reused.
  LoginManager.logOut();
  const result = await LoginManager.logInWithPermissions([
    'public_profile',
    'email',
  ]);
  if (result.isCancelled) {
    throw new SocialSignInCancelled();
  }
  const access = await AccessToken.getCurrentAccessToken();
  if (access?.accessToken) {
    return { provider: 'facebook', access_token: access.accessToken };
  }
  // iOS without tracking permission falls back to Limited Login: no Graph
  // token, only an OpenID Connect JWT.
  if (Platform.OS === 'ios') {
    const auth = await AuthenticationToken.getAuthenticationTokenIOS();
    if (auth?.authenticationToken) {
      return { provider: 'facebook', id_token: auth.authenticationToken };
    }
  }
  throw new Error('Facebook did not return a sign-in token. Please try again.');
}

export function getSocialCredential(
  provider: SocialProvider,
): Promise<SocialCredential> {
  return provider === 'apple' ? getAppleCredential() : getFacebookCredential();
}

/** Sign out of the provider SDKs too (Apple has no local session). */
export function signOutOfSocialProviders() {
  if (facebookReady) {
    LoginManager.logOut();
  }
}
