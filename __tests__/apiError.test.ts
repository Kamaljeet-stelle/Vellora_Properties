import {
  NETWORK_MESSAGES,
  getApiErrorMessage,
  toFriendlyMessage,
} from '../src/services/apiError';

test('technical network text is replaced with friendly messages', () => {
  expect(toFriendlyMessage('timeout of 30000ms exceeded')).toBe(
    NETWORK_MESSAGES.timeout,
  );
  expect(toFriendlyMessage('Network Error')).toBe(NETWORK_MESSAGES.offline);
  expect(toFriendlyMessage('Request failed with status code 500')).toBe(
    NETWORK_MESSAGES.server,
  );
  expect(
    getApiErrorMessage({ message: 'SQLSTATE[42S22]: Column not found' }, 'x'),
  ).toBe(NETWORK_MESSAGES.server);
});

test('real API messages are kept', () => {
  expect(getApiErrorMessage({ message: 'The email has already been taken.' }, 'x')).toBe(
    'The email has already been taken.',
  );
  expect(getApiErrorMessage({}, 'Fallback')).toBe('Fallback');
});
