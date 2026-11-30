import type { PropertyType } from '../types';

export const APP_NAME = 'Welvorra Properties';
export const PERSIST_KEY = 'vellora-root-v2';
export const DEFAULT_CURRENCY = 'AED';
export const PHONE_PREFIX = '+971';
export const SUPPORT_EMAIL = 'support@welvorra.example.com';

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartment: 'Apartment',
  villa: 'Villa',
  townhouse: 'Townhouse',
  penthouse: 'Penthouse',
  plot: 'Plot',
  office: 'Office',
  shop: 'Shop',
};

export const RESIDENTIAL_TYPES: PropertyType[] = [
  'apartment',
  'villa',
  'townhouse',
  'plot',
  'penthouse',
];
export const COMMERCIAL_TYPES: PropertyType[] = ['office', 'shop'];

export const AMENITIES = [
  'Private pool',
  'Shared pool',
  'Gym',
  'Balcony',
  'Sea view',
  'Covered parking',
  "Maid's room",
  'Private garden',
  'Concierge',
  'Smart home',
  'Kids play area',
  'Pet friendly',
];

export const PRICE_STEPS = [
  500000, 750000, 1000000, 1500000, 2000000, 3000000, 5000000, 7500000,
  10000000, 20000000,
];

export const SELL_STEPS = [
  'Type',
  'Location',
  'Details',
  'Photos',
  'Amenities',
  'Contact',
  'Review',
] as const;

export type MarketSegment = 'buy' | 'projects' | 'commercial';

export const MARKET_SEGMENTS: { value: MarketSegment; label: string }[] = [
  { value: 'buy', label: 'Buy' },
  { value: 'projects', label: 'New Projects' },
  { value: 'commercial', label: 'Commercial' },
];
