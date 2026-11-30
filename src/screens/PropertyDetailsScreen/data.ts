import { PROPERTY_TYPE_LABELS } from '../../constants/appConstants';
import type { Property } from '../../types';
import {
  formatCompactPrice,
  formatDate,
  formatNumber,
  monthlyPayment,
} from '../../utils';

export type StatKey = 'bedrooms' | 'bathrooms' | 'area' | 'type';
export type Stat = { key: StatKey; label: string; value: string };
export type InfoRow = { label: string; value: string };

/** Descriptions longer than this get the "Read more" toggle. */
export const DESCRIPTION_CLAMP_CHARS = 110;
export const DESCRIPTION_CLAMP_LINES = 3;

export function locationText(property: Property): string {
  return `${property.community}, ${property.city}`;
}

/** The API's own type name ("Hotel Apartment") when known. */
export function typeText(property: Property): string {
  return property.typeLabel ?? PROPERTY_TYPE_LABELS[property.propertyType];
}

export function descriptionText(property: Property): string {
  if (property.description) {
    return property.description;
  }
  const type = typeText(property).toLowerCase();
  const beds = property.bedrooms != null ? `${property.bedrooms}-bedroom ` : '';
  return `A ${beds}${type} in ${locationText(property)}.`;
}

export function buildStats(property: Property): Stat[] {
  const stats: Stat[] = [];
  if (property.bedrooms != null) {
    stats.push({
      key: 'bedrooms',
      label: 'Bedrooms',
      value: String(property.bedrooms),
    });
  }
  if (property.bathrooms != null) {
    stats.push({
      key: 'bathrooms',
      label: 'Bathrooms',
      value: String(property.bathrooms),
    });
  }
  if (property.areaSqft != null) {
    stats.push({
      key: 'area',
      label: 'Area',
      value: `${formatNumber(property.areaSqft)} sqft`,
    });
  }
  stats.push({
    key: 'type',
    label: 'Type',
    value: typeText(property),
  });
  return stats;
}

export function pricePerSqft(property: Property): number | null {
  if (!property.areaSqft) {
    return null;
  }
  return Math.round(property.price / property.areaSqft);
}

export function buildInfoRows(property: Property): InfoRow[] {
  // The API sends ready-made rows (type, purpose, reference, added on...).
  const rows: InfoRow[] = property.details?.length
    ? [...property.details]
    : buildLocalInfoRows(property);
  const perSqft = pricePerSqft(property);
  if (perSqft != null) {
    rows.push({
      label: 'Price per sq ft',
      value: `${property.currency} ${formatNumber(perSqft)}`,
    });
  }
  return rows;
}

function buildLocalInfoRows(property: Property): InfoRow[] {
  const rows: InfoRow[] = [
    { label: 'Type', value: typeText(property) },
    {
      label: 'Purpose',
      value: property.purpose === 'rent' ? 'For rent' : 'For sale',
    },
    {
      label: 'Completion',
      value: property.completion === 'ready' ? 'Ready' : 'Off-plan',
    },
  ];
  if (property.furnishing) {
    rows.push({
      label: 'Furnishing',
      value: property.furnishing === 'furnished' ? 'Furnished' : 'Unfurnished',
    });
  }
  if (property.addedAt) {
    rows.push({ label: 'Added', value: formatDate(property.addedAt) });
  }
  return rows;
}

export function shareMessage(property: Property): string {
  return `${property.title} — ${property.currency} ${formatNumber(
    property.price,
  )} · ${locationText(property)}`;
}

export function mapsUrl(
  latitude: number,
  longitude: number,
  platform: string,
): string {
  const coords = `${latitude},${longitude}`;
  return platform === 'ios' ? `maps:?q=${coords}` : `geo:${coords}?q=${coords}`;
}

// Mortgage calculator

export type MortgageInputs = { downPct: number; years: number; rate: number };

export const MORTGAGE_DEFAULTS: MortgageInputs = {
  downPct: 25,
  years: 25,
  rate: 4.25,
};

export const MORTGAGE_LIMITS = {
  downPct: { min: 10, max: 80, step: 1 },
  years: { min: 5, max: 30, step: 1 },
  rate: { min: 1, max: 10, step: 0.05 },
} as const;

export type MortgageResult = {
  downAmount: number;
  loan: number;
  monthly: number;
};

export function computeMortgage(
  price: number,
  { downPct, years, rate }: MortgageInputs,
): MortgageResult {
  const downAmount = (price * downPct) / 100;
  const loan = price - downAmount;
  return {
    downAmount,
    loan,
    monthly: Math.round(monthlyPayment(loan, rate, years)),
  };
}

export function formatPercent(value: number): string {
  return `${Number(value.toFixed(2))}%`;
}

export function formatDownPayment(
  downPct: number,
  downAmount: number,
  currency: string,
): string {
  return `${formatPercent(downPct)} · ${currency} ${formatCompactPrice(
    downAmount,
  )}`;
}
