import { Linking } from 'react-native';
import { isValidEmail } from '../../utils';
import { showToast } from './AppToast';

/** Opens a URL in another app; a toast explains when nothing can open it. */
export async function openLink(url: string, failMessage: string) {
  try {
    await Linking.openURL(url);
  } catch {
    showToast(failMessage, { type: 'error' });
  }
}

/** Opens the mail app for a validated address. */
export function openEmail(email?: string | null, subject?: string) {
  const address = email?.trim() ?? '';
  if (!isValidEmail(address)) {
    showToast('This email address is not valid.', { type: 'error' });
    return;
  }
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  openLink(
    `mailto:${address}${query}`,
    `No email app is set up on this device. Write to ${address}.`,
  );
}

/** Starts a phone call for a number with at least 7 digits. */
export function openPhone(phone?: string | null) {
  const number = (phone ?? '').replace(/[^\d+]/g, '');
  if (number.replace(/\D/g, '').length < 7) {
    showToast('This phone number is not valid.', { type: 'error' });
    return;
  }
  openLink(`tel:${number}`, `Calling isn't available on this device. Number: ${phone}`);
}
