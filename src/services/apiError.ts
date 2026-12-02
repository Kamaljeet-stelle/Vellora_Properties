/** Friendly text for failures the user can't act on technically. */
export const NETWORK_MESSAGES = {
  timeout: 'The server is taking too long to respond. Please try again.',
  offline:
    "Can't reach the server. Check your internet connection and try again.",
  server: 'Something went wrong on our side. Please try again in a moment.',
} as const;

/**
 * Raw library / server text that must never reach a screen, e.g. axios's
 * "timeout of 30000ms exceeded", "Network Error", "Request failed with status
 * code 500", or a Laravel debug message like "SQLSTATE[...]".
 */
const TECHNICAL_MESSAGE =
  /timeout of \d+ms|exceeded|network error|request failed with status code|econn|etimedout|enotfound|socket|sqlstate|stack trace|exception|server error|unexpected token|json parse/i;

/** Replaces technical text with a friendly message; keeps real API messages. */
export function toFriendlyMessage(message: string): string {
  if (!TECHNICAL_MESSAGE.test(message)) {
    return message;
  }
  if (/timeout|exceeded|etimedout/i.test(message)) {
    return NETWORK_MESSAGES.timeout;
  }
  if (/network error|econn|enotfound|socket/i.test(message)) {
    return NETWORK_MESSAGES.offline;
  }
  return NETWORK_MESSAGES.server;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'string' && error.trim()) {
    return toFriendlyMessage(error.trim());
  }
  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) {
      return toFriendlyMessage(message.trim());
    }
    if (Array.isArray(message) && message.length > 0) {
      return toFriendlyMessage(message.map(String).join(', '));
    }
  }
  return fallback;
}
