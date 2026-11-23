import type { NotificationPrefs } from '../../store/slices/appSlice';

export type NotificationOption = {
  key: keyof NotificationPrefs;
  title: string;
  caption: string;
};

export const NOTIFICATION_OPTIONS: NotificationOption[] = [
  {
    key: 'newMatches',
    title: 'New matches',
    caption: 'New properties for sale matching your searches',
  },
  {
    key: 'priceDrops',
    title: 'Price drops',
    caption: 'When a saved property drops in price',
  },
  {
    key: 'agentReplies',
    title: 'Agent replies',
    caption: 'When an agent responds to your enquiry',
  },
  {
    key: 'marketNews',
    title: 'Market news',
    caption: 'Monthly market updates and launches',
  },
];
