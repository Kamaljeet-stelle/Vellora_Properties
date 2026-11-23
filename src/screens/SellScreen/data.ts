import {
  Bell,
  ShieldCheck,
  Upload,
  type LucideIcon,
} from 'lucide-react-native';

export type SellBenefit = {
  key: string;
  icon: LucideIcon;
  title: string;
  caption: string;
};

export const SELL_BENEFITS: SellBenefit[] = [
  {
    key: 'create',
    icon: Upload,
    title: 'Create a listing in minutes',
    caption: 'Add photos, details and your asking price.',
  },
  {
    key: 'review',
    icon: ShieldCheck,
    title: 'Reviewed before it goes live',
    caption: 'Every listing is checked for accuracy.',
  },
  {
    key: 'track',
    icon: Bell,
    title: 'Track enquiries',
    caption: 'Manage price and status from My listings.',
  },
];
