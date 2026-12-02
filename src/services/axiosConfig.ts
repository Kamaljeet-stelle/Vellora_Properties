import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosError } from 'axios';
import { TurboModuleRegistry, type TurboModule } from 'react-native';
import {
  API_CONSTANTS,
  API_STORAGE_KEYS,
  USE_MOCK_AUTH,
} from '../constants/apiConstants';
import { NETWORK_MESSAGES } from './apiError';

/**
 * The Welvorra API authenticates with the `welvorra-session` cookie issued by
 * POST /login (not a bearer token). `withCredentials` makes the native HTTP
 * stack store and send that cookie. Writes to the auth routes also need the
 * X-XSRF-TOKEN header: the URL-decoded XSRF-TOKEN cookie, captured below from
 * Set-Cookie on any response (GET /login always sets it).
 */
export const network = axios.create({
  baseURL: API_CONSTANTS.baseUrl,
  timeout: API_CONSTANTS.timeoutMs,
  withCredentials: true,
  headers: {
    accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

/** Registered by the app root so this module never imports the store. */
let unauthorizedHandler: (() => void) | null = null;
let unauthorizedHandled = false;
let sessionActive = false;
let xsrfToken: string | null = null;

/** true after sign-in (or a restored sign-in) until sign-out. */
export function isSessionActive(): boolean {
  return sessionActive;
}

export function getXsrfToken(): string | null {
  return xsrfToken;
}

/** Pulls XSRF-TOKEN out of Set-Cookie (a string or array, maybe comma-joined). */
function captureXsrfToken(setCookie: unknown) {
  const raw = Array.isArray(setCookie) ? setCookie.join(';') : setCookie;
  if (typeof raw !== 'string') {
    return;
  }
  const match = raw.match(/XSRF-TOKEN=([^;,\s]+)/);
  if (match) {
    try {
      xsrfToken = decodeURIComponent(match[1]);
    } catch {
      xsrfToken = match[1];
    }
  }
}

type CookieClearer = { clearCookies: (cb: (ok: boolean) => void) => void };

/**
 * Empties the native cookie jar (welvorra-session + XSRF-TOKEN) and forgets the
 * cached XSRF token. Needed before login/register: a leftover logged-in session
 * makes the backend's `guest` routes (GET /login, POST /register) redirect to
 * http://www.welvorra.com, which iOS blocks, so the request fails with
 * "Network Error".
 */
export function clearSessionCookies(): Promise<void> {
  xsrfToken = null;
  return new Promise(resolve => {
    try {
      // RN's built-in Networking module; no extra native dependency needed.
      const networking = TurboModuleRegistry.get<
        TurboModule & CookieClearer
      >('Networking');
      if (!networking) {
        resolve();
        return;
      }
      networking.clearCookies(() => resolve());
    } catch {
      resolve();
    }
  });
}

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

/**
 * Stores the app's signed-in marker. With cookie auth the session itself lives
 * in the native cookie jar; this only remembers that the user signed in.
 */
export async function setAccessToken(token: string | null) {
  sessionActive = !!token && !USE_MOCK_AUTH;
  if (!token) {
    await AsyncStorage.removeItem(API_STORAGE_KEYS.accessToken);
    return;
  }
  await AsyncStorage.setItem(API_STORAGE_KEYS.accessToken, token);
  unauthorizedHandled = false;
}

network.interceptors.request.use(config => {
  if (config.data instanceof FormData) {
    config.headers.delete('Content-Type');
  }
  const method = (config.method ?? 'get').toLowerCase();
  if (method !== 'get' && xsrfToken) {
    config.headers.set('X-XSRF-TOKEN', xsrfToken);
  }
  return config;
});

function normalizeMessage(value: unknown): string | undefined {
  if (typeof value === 'string' && value.trim()) {
    return value.trim();
  }
  if (Array.isArray(value) && value.length > 0) {
    return value.map(String).join(', ');
  }
  return undefined;
}

/** Laravel 422: { message, errors: { field: [msg] } } -> first field message. */
function firstValidationError(errors: unknown): string | undefined {
  if (!errors || typeof errors !== 'object') {
    return undefined;
  }
  const first = Object.values(errors as Record<string, unknown>)[0];
  return normalizeMessage(Array.isArray(first) ? first[0] : first);
}

/**
 * Friendly text for failures with no usable API message: no response at all
 * (timeout / offline) or a 5xx (Laravel debug text must not reach the UI).
 */
function networkFailureMessage(
  error: AxiosError,
  status: number | undefined,
): string | undefined {
  if (status == null) {
    const timedOut =
      error.code === 'ECONNABORTED' ||
      error.code === 'ETIMEDOUT' ||
      /timeout/i.test(error.message ?? '');
    return timedOut ? NETWORK_MESSAGES.timeout : NETWORK_MESSAGES.offline;
  }
  return status >= 500 ? NETWORK_MESSAGES.server : undefined;
}

network.interceptors.response.use(
  response => {
    captureXsrfToken(response?.headers?.['set-cookie']);
    return response?.data;
  },
  (error: AxiosError<Record<string, unknown>>) => {
    captureXsrfToken(error.response?.headers?.['set-cookie']);
    const data = error.response?.data;
    const status = error.response?.status;

    // Only a real session can expire; guests and mock sign-in never had one.
    if (
      status === 401 &&
      sessionActive &&
      !unauthorizedHandled &&
      unauthorizedHandler
    ) {
      unauthorizedHandled = true;
      unauthorizedHandler();
    }

    const message =
      networkFailureMessage(error, status) ??
      (status === 422 ? firstValidationError(data?.errors) : undefined) ??
      normalizeMessage(data?.message) ??
      normalizeMessage(data?.error) ??
      normalizeMessage(error.message);

    return Promise.reject(message ? { ...data, message, status } : error);
  },
);
