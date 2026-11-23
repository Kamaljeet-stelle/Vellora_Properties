import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosError } from 'axios';
import { API_CONSTANTS, API_STORAGE_KEYS } from '../constants/apiConstants';

export const network = axios.create({
  baseURL: API_CONSTANTS.baseUrl,
  timeout: API_CONSTANTS.timeoutMs,
  headers: { accept: 'application/json', 'Content-Type': 'application/json' },
});

/** Registered by the app root so this module never imports the store. */
let unauthorizedHandler: (() => void) | null = null;
let unauthorizedHandled = false;
/** undefined = not loaded yet; avoids an AsyncStorage read per request. */
let cachedAccessToken: string | null | undefined;

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

export async function setAccessToken(token: string | null) {
  cachedAccessToken = token;
  if (!token) {
    await AsyncStorage.removeItem(API_STORAGE_KEYS.accessToken);
    return;
  }
  await AsyncStorage.setItem(API_STORAGE_KEYS.accessToken, token);
  unauthorizedHandled = false;
}

network.interceptors.request.use(async config => {
  if (cachedAccessToken === undefined) {
    cachedAccessToken = await AsyncStorage.getItem(
      API_STORAGE_KEYS.accessToken,
    );
  }
  if (cachedAccessToken) {
    config.headers.set('Authorization', `Bearer ${cachedAccessToken}`);
  }
  if (config.data instanceof FormData) {
    config.headers.delete('Content-Type');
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

network.interceptors.response.use(
  response => response?.data,
  (error: AxiosError<Record<string, unknown>>) => {
    const data = error.response?.data;
    const status = error.response?.status;

    if (
      status === 401 &&
      error.config?.headers?.Authorization &&
      !unauthorizedHandled &&
      unauthorizedHandler
    ) {
      unauthorizedHandled = true;
      unauthorizedHandler();
    }

    const message =
      normalizeMessage(data?.message) ??
      normalizeMessage(data?.error) ??
      normalizeMessage(error.message);

    return Promise.reject(message ? { ...data, message, status } : error);
  },
);
