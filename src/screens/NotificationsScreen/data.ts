import type { AlertFilter } from './hooks/useAccountAlerts';

export const filterOptions: { value: AlertFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
];

export function unreadSubtitle(unread: number) {
  return unread ? `${unread} unread` : "You're all caught up.";
}
