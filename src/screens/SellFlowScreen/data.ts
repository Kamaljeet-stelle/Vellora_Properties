import { stripPhonePrefix } from '../../utils/phone';
import {
  COMMERCIAL_TYPES,
  DEFAULT_CURRENCY,
  PROPERTY_TYPE_LABELS,
  RESIDENTIAL_TYPES,
  SELL_STEPS,
} from '../../constants/appConstants';
import type {
  AuthUser,
  Location,
  Property,
  PropertyCategory,
  SellDraft,
} from '../../types';
import { formatNumber, isValidEmail, isValidPhone } from '../../utils';

export const TOTAL_STEPS = SELL_STEPS.length;
export const REVIEW_STEP = TOTAL_STEPS;
export const MAX_PHOTOS = 8;

export type PickerKind = 'community' | 'bedrooms' | 'bathrooms';
export type PickerOption = { value: string; label: string };

export const CATEGORY_OPTIONS: { value: PropertyCategory; label: string }[] = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
];

export const COMPLETION_OPTIONS: {
  value: SellDraft['completion'];
  label: string;
}[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'off-plan', label: 'Off-plan' },
];

export const FURNISHING_OPTIONS: {
  value: SellDraft['furnishing'];
  label: string;
}[] = [
  { value: 'furnished', label: 'Furnished' },
  { value: 'unfurnished', label: 'Unfurnished' },
];

export const ROLE_OPTIONS: { value: SellDraft['role']; label: string }[] = [
  { value: 'owner', label: 'Owner' },
  { value: 'agent', label: 'Agent' },
];

const BEDROOM_OPTIONS: PickerOption[] = [
  { value: '0', label: 'Studio' },
  ...[1, 2, 3, 4, 5, 6, 7].map(n => ({ value: String(n), label: String(n) })),
];
const BATHROOM_OPTIONS: PickerOption[] = [1, 2, 3, 4, 5, 6, 7].map(n => ({
  value: String(n),
  label: String(n),
}));

export const PICKER_TITLES: Record<PickerKind, string> = {
  community: 'Community',
  bedrooms: 'Bedrooms',
  bathrooms: 'Bathrooms',
};

export function createInitialDraft(user: AuthUser | null): SellDraft {
  return {
    category: 'residential',
    completion: 'ready',
    furnishing: 'unfurnished',
    photos: [],
    amenities: [],
    role: 'owner',
    contactName: user?.name ?? '',
    mobile: stripPhonePrefix(user?.phone),
    email: user?.email ?? '',
    authorised: false,
  };
}

export function typesForCategory(category: PropertyCategory) {
  return category === 'commercial' ? COMMERCIAL_TYPES : RESIDENTIAL_TYPES;
}

/** Plots and commercial units have no bedroom / bathroom count. */
export function needsRooms(draft: SellDraft): boolean {
  return draft.category === 'residential' && draft.propertyType !== 'plot';
}

export function bedroomsLabel(bedrooms?: number): string | undefined {
  if (bedrooms == null) {
    return undefined;
  }
  return bedrooms === 0 ? 'Studio' : String(bedrooms);
}

/** "1,850,000" from any typed text; empty string when no digits. */
export function formatDigits(text: string): string {
  const digits = text.replace(/\D/g, '');
  return digits ? formatNumber(Number(digits)) : '';
}

export function toNumber(text?: string): number {
  return Number((text ?? '').replace(/\D/g, '')) || 0;
}

/** Suggested listing title, e.g. "2 Bedroom Apartment in Marina Gate". */
export function titleSuggestion(draft: SellDraft): string | undefined {
  if (!draft.propertyType || !draft.building?.trim()) {
    return undefined;
  }
  const type = PROPERTY_TYPE_LABELS[draft.propertyType];
  const building = draft.building.trim();
  if (!needsRooms(draft)) {
    return `${type} in ${building}`;
  }
  const beds = draft.bedrooms ?? 1;
  return beds === 0
    ? `Studio ${type} in ${building}`
    : `${beds} Bedroom ${type} in ${building}`;
}

export function communityOptions(locations: Location[]): PickerOption[] {
  return locations
    .filter(l => l.kind === 'community')
    .map(l => {
      const label = `${l.name}, ${l.parent}`;
      return { value: label, label };
    });
}

export function pickerOptions(
  kind: PickerKind,
  communities: PickerOption[],
): PickerOption[] {
  if (kind === 'community') {
    return communities;
  }
  return kind === 'bedrooms' ? BEDROOM_OPTIONS : BATHROOM_OPTIONS;
}

export function pickerValue(
  kind: PickerKind,
  draft: SellDraft,
): string | undefined {
  if (kind === 'community') {
    return draft.community;
  }
  const value = kind === 'bedrooms' ? draft.bedrooms : draft.bathrooms;
  return value == null ? undefined : String(value);
}

export function pickerPatch(
  kind: PickerKind,
  value: string,
): Partial<SellDraft> {
  if (kind === 'community') {
    return { community: value };
  }
  return kind === 'bedrooms'
    ? { bedrooms: Number(value) }
    : { bathrooms: Number(value) };
}

export function isStepValid(step: number, draft: SellDraft): boolean {
  switch (step) {
    case 1:
      return (
        !!draft.propertyType &&
        typesForCategory(draft.category).includes(draft.propertyType)
      );
    case 2:
      return !!draft.community && !!draft.building?.trim();
    case 3:
      return (
        !!draft.title?.trim() &&
        toNumber(draft.price) > 0 &&
        toNumber(draft.area) > 0 &&
        (!needsRooms(draft) ||
          (draft.bedrooms != null && draft.bathrooms != null))
      );
    case 4:
      return draft.photos.length > 0;
    case 5:
      return true;
    case 6:
      return (
        !!draft.contactName?.trim() &&
        isValidPhone(draft.mobile ?? '') &&
        isValidEmail(draft.email ?? '') &&
        draft.authorised
      );
    case REVIEW_STEP:
      return [1, 2, 3, 4, 5, 6].every(s => isStepValid(s, draft));
    default:
      return false;
  }
}

export function locationLabel(draft: SellDraft): string {
  const community = draft.community?.split(',')[0];
  return [draft.building?.trim(), community].filter(Boolean).join(', ');
}

/** Shapes the draft like a Property so the shared PropertyCard can preview it. */
export function draftToPreview(draft: SellDraft): Property {
  const rooms = needsRooms(draft);
  return {
    id: 'draft',
    title: draft.title?.trim() || 'New listing',
    price: toNumber(draft.price),
    currency: DEFAULT_CURRENCY,
    propertyType: draft.propertyType ?? 'apartment',
    category: draft.category,
    bedrooms: rooms ? draft.bedrooms : undefined,
    bathrooms: rooms ? draft.bathrooms : undefined,
    areaSqft: toNumber(draft.area) || undefined,
    community: locationLabel(draft),
    city: draft.community?.split(',')[1]?.trim() ?? '',
    images: draft.photos,
    description: draft.description,
    completion: draft.completion,
    furnishing: draft.furnishing,
    amenities: draft.amenities,
    agentId: '',
    addedAt: new Date().toISOString(),
  };
}

export type ReviewRow = {
  key: string;
  label: string;
  value: string;
  step: number;
};

export function reviewRows(draft: SellDraft): ReviewRow[] {
  const role = ROLE_OPTIONS.find(r => r.value === draft.role)?.label ?? '';
  return [
    {
      key: 'location',
      label: 'Location',
      value: locationLabel(draft),
      step: 2,
    },
    {
      key: 'price',
      label: 'Price',
      value: `${DEFAULT_CURRENCY} ${formatNumber(toNumber(draft.price))}`,
      step: 3,
    },
    {
      key: 'area',
      label: 'Area',
      value: `${formatNumber(toNumber(draft.area))} sq ft`,
      step: 3,
    },
    {
      key: 'amenities',
      label: 'Amenities',
      value: `${draft.amenities.length} selected`,
      step: 5,
    },
    {
      key: 'photos',
      label: 'Photos',
      value: String(draft.photos.length),
      step: 4,
    },
    {
      key: 'contact',
      label: 'Contact',
      value: `${draft.contactName?.trim() ?? ''} (${role})`,
      step: 6,
    },
  ];
}

export function toggleItem(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter(x => x !== item) : [...list, item];
}

export { stripPhonePrefix };
