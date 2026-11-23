import {
  COMMERCIAL_TYPES,
  PRICE_STEPS,
  PROPERTY_TYPE_LABELS,
  RESIDENTIAL_TYPES,
} from '../../constants/appConstants';
import type {
  CompletionStatus,
  Furnishing,
  PropertyCategory,
  PropertyType,
} from '../../types';
import { formatCompactPrice } from '../../utils';

export type Option<T> = { value: T; label: string };

export const CATEGORY_OPTIONS: Option<PropertyCategory | 'all'>[] = [
  { value: 'all', label: 'All' },
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
];

export const COMPLETION_OPTIONS: Option<CompletionStatus | 'all'>[] = [
  { value: 'all', label: 'All' },
  { value: 'ready', label: 'Ready' },
  { value: 'off-plan', label: 'Off-plan' },
];

export const FURNISHING_OPTIONS: Option<Furnishing | 'any'>[] = [
  { value: 'any', label: 'Any' },
  { value: 'furnished', label: 'Furnished' },
  { value: 'unfurnished', label: 'Unfurnished' },
];

/** 0 = studio, 5 = "5+" (matches propertyQuery). */
export const BEDROOM_OPTIONS: Option<number>[] = [
  { value: 0, label: 'Studio' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
  { value: 5, label: '5+' },
];

export const BATHROOM_OPTIONS: Option<number>[] = BEDROOM_OPTIONS.slice(1);

export const ANY_PRICE = 'any';

export const PRICE_OPTIONS: Option<string>[] = [
  { value: ANY_PRICE, label: 'Any' },
  ...PRICE_STEPS.map(step => ({
    value: String(step),
    label: `AED ${formatCompactPrice(step)}`,
  })),
];

export function typesForCategory(
  category: PropertyCategory | 'all' | undefined,
): PropertyType[] {
  if (category === 'residential') {
    return RESIDENTIAL_TYPES;
  }
  if (category === 'commercial') {
    return COMMERCIAL_TYPES;
  }
  return [...RESIDENTIAL_TYPES, ...COMMERCIAL_TYPES];
}

export function typeOptions(
  category: PropertyCategory | 'all' | undefined,
): Option<PropertyType>[] {
  return typesForCategory(category).map(type => ({
    value: type,
    label: PROPERTY_TYPE_LABELS[type],
  }));
}

export function toggleValue<T>(list: T[] | undefined, value: T): T[] {
  const current = list ?? [];
  return current.includes(value)
    ? current.filter(v => v !== value)
    : [...current, value];
}

/** Keeps digits only; empty -> undefined. */
export function parseNumber(text: string): number | undefined {
  const digits = text.replace(/\D/g, '');
  return digits ? Number(digits) : undefined;
}

export function priceLabel(prefix: string, value?: number): string {
  return `${prefix}: ${value != null ? formatCompactPrice(value) : 'any'}`;
}
