import type {
  CompletionStatus,
  Furnishing,
  Property,
  PropertyCategory,
  PropertyPurpose,
  PropertyType,
} from '../../types';
import { rememberAgent } from '../agentCache';
import {
  listingAgentId,
  mapCardAgent,
  mapListingAgent,
  type ApiCardAgent,
  type ApiListingAgent,
} from './agentMapper';
import {
  absoluteUrl,
  parseAmount,
  parseCompactAmount,
  parseDisplayDate,
  parseRoomCount,
  slugFromHref,
  splitLocation,
} from './parse';

/** Property card from GET /properties, /home, /brokers/{slug}, similar[]. */
export type ApiPropertyCard = ApiCardAgent & {
  id: number;
  slug?: string | null;
  href: string;
  image?: string | null;
  type?: string | null;
  isNew?: boolean;
  isFeatured?: boolean;
  isVerified?: boolean;
  price?: string | null;
  title: string;
  location?: string | null;
  beds?: string | null;
  baths?: string | null;
  area?: string | null;
  tags?: string[] | null;
  summary?: string | null;
  handover?: string | null;
  paymentPlan?: string | null;
};

/** GET /properties/{slug} `data`. */
export type ApiPropertyDetail = Omit<ApiPropertyCard, 'agentName'> & {
  agentName?: string | null;
  price_aed?: number | null;
  purpose?: string | null;
  purpose_label?: string | null;
  reference?: string | null;
  description?: string | null;
  details?: { label: string; value: string }[] | null;
  amenities?: string[] | null;
  gallery?: string[] | null;
  map?: { lat?: number | null; lng?: number | null } | null;
  full_location?: string | null;
  floor_plan?: string | null;
  agent?: ApiListingAgent | null;
};

/** GET /properties?view=map `map[]`. */
export type ApiMapPin = {
  id: number;
  lat: number | null;
  lng: number | null;
  /** Compact, e.g. "AED 2.9M". */
  price: string;
  title: string;
  href: string;
  image?: string | null;
  /** "Apartment · 2 Beds" */
  meta?: string | null;
};

/** API type value/label -> the app's PropertyType (the API has 16 types). */
const TYPE_ALIASES: Record<string, PropertyType> = {
  apartment: 'apartment',
  'hotel-apartment': 'apartment',
  'residential-floor': 'apartment',
  'residential-building': 'apartment',
  villa: 'villa',
  'villa-compound': 'villa',
  townhouse: 'townhouse',
  penthouse: 'penthouse',
  plot: 'plot',
  'residential-plot': 'plot',
  'commercial-plot': 'plot',
  office: 'office',
  'commercial-building': 'office',
  'labour-camp': 'office',
  shop: 'shop',
  showroom: 'shop',
};

const COMMERCIAL_TYPES = new Set([
  'office',
  'shop',
  'showroom',
  'labour-camp',
  'commercial-plot',
  'commercial-building',
]);

/** "Hotel Apartment" -> "hotel-apartment". */
export function typeValue(label?: string | null): string {
  return (label ?? '').trim().toLowerCase().replace(/\s+/g, '-');
}

export function mapPropertyType(label?: string | null): PropertyType {
  return TYPE_ALIASES[typeValue(label)] ?? 'apartment';
}

export function mapCategory(label?: string | null): PropertyCategory {
  return COMMERCIAL_TYPES.has(typeValue(label)) ? 'commercial' : 'residential';
}

function detailValue(
  details: ApiPropertyDetail['details'],
  label: string,
): string | undefined {
  return details?.find(d => d.label.toLowerCase() === label.toLowerCase())
    ?.value;
}

function mapCompletion(
  tags?: string[] | null,
  completion?: string,
): CompletionStatus {
  const text = [completion, ...(tags ?? [])].join(' ').toLowerCase();
  return /off[\s-_]?plan/.test(text) ? 'off-plan' : 'ready';
}

function mapFurnishing(text?: string): Furnishing | undefined {
  if (!text) {
    return undefined;
  }
  return /^unfurnished/i.test(text.trim()) ? 'unfurnished' : 'furnished';
}

function mapPurpose(
  purpose?: string | null,
  price?: string | null,
): PropertyPurpose {
  if (purpose === 'rent' || /\/\s*(yr|year|mo|month)/i.test(price ?? '')) {
    return 'rent';
  }
  return 'sale';
}

export function propertySlug(api: { slug?: string | null; href: string }) {
  return api.slug || slugFromHref(api.href);
}

export function mapApiPropertyCard(api: ApiPropertyCard): Property {
  const id = propertySlug(api);
  const { community, city } = splitLocation(api.location);
  const agent = mapCardAgent(api, id);
  rememberAgent(agent);
  const image = absoluteUrl(api.image);
  return {
    id,
    title: api.title,
    price: parseAmount(api.price) ?? 0,
    priceLabel: api.price ?? undefined,
    currency: 'AED',
    propertyType: mapPropertyType(api.type),
    typeLabel: api.type ?? undefined,
    category: mapCategory(api.type),
    bedrooms: parseRoomCount(api.beds),
    bathrooms: parseRoomCount(api.baths),
    areaSqft: parseAmount(api.area),
    community,
    city,
    images: image ? [image] : [],
    description: api.summary ?? undefined,
    completion: mapCompletion(api.tags),
    amenities: [],
    featured: api.isFeatured,
    verified: api.isVerified,
    agentId: agent?.id ?? '',
    addedAt: '',
    purpose: mapPurpose(undefined, api.price),
    tags: api.tags ?? undefined,
  };
}

export function mapApiPropertyDetail(api: ApiPropertyDetail): Property {
  const card = mapApiPropertyCard({ ...api, agentName: api.agentName ?? '' });
  const agent = api.agent
    ? mapListingAgent(api.agent, listingAgentId(card.id))
    : null;
  rememberAgent(agent);
  const gallery = (api.gallery ?? [])
    .map(absoluteUrl)
    .filter((url): url is string => !!url);
  const location = splitLocation(api.full_location ?? api.location);
  return {
    ...card,
    ...location,
    price: api.price_aed ?? card.price,
    images: gallery.length ? gallery : card.images,
    description: api.description ?? card.description,
    completion: mapCompletion(api.tags, detailValue(api.details, 'Completion')),
    furnishing: mapFurnishing(detailValue(api.details, 'Furnishing')),
    amenities: api.amenities ?? [],
    agentId: agent?.id ?? card.agentId,
    addedAt: parseDisplayDate(detailValue(api.details, 'Added on')),
    latitude: api.map?.lat ?? undefined,
    longitude: api.map?.lng ?? undefined,
    purpose: mapPurpose(api.purpose, api.price),
    reference: api.reference ?? undefined,
    floorPlan: absoluteUrl(api.floor_plan),
    details: api.details ?? undefined,
  };
}

/** Map pins are lighter than cards: enough for a marker and a compact card. */
export function mapApiMapPin(api: ApiMapPin): Property | null {
  if (api.lat == null || api.lng == null) {
    return null;
  }
  const [typeLabel, beds] = (api.meta ?? '').split('·').map(s => s.trim());
  const image = absoluteUrl(api.image);
  return {
    id: slugFromHref(api.href),
    title: api.title,
    price: parseCompactAmount(api.price) ?? 0,
    priceLabel: api.price,
    currency: 'AED',
    propertyType: mapPropertyType(typeLabel),
    typeLabel: typeLabel || undefined,
    category: mapCategory(typeLabel),
    bedrooms: parseRoomCount(beds),
    community: '',
    city: '',
    images: image ? [image] : [],
    completion: 'ready',
    amenities: [],
    agentId: '',
    addedAt: '',
    latitude: api.lat,
    longitude: api.lng,
  };
}
