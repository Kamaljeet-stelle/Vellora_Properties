import type {
  Award,
  ContentPage,
  FloorPlan,
  Guide,
  MarketTrends,
  Option,
  PropertyFilters,
  PropertyType,
  SearchOptions,
  SellOptions,
} from '../../types';
import { mapPropertyType } from './propertyMapper';
import { absoluteUrl, htmlToParagraphs, htmlToText } from './parse';

export type ApiOption<V = string> = { value: V; label: string };

export type ApiGuide = {
  id: number;
  slug: string;
  title: string;
  image?: string | null;
  category?: string | null;
  excerpt?: string | null;
  author?: string | null;
  date?: string | null;
  read_time?: string | null;
  body?: string | null;
};

export type ApiAward = {
  id: number;
  title: string;
  category: string;
  rank: string;
  description?: string | null;
  winner: string;
  image?: string | null;
};

export type ApiFloorPlan = {
  id: number;
  slug: string;
  title: string;
  plan: string;
  is_pdf?: boolean;
  location?: string | null;
};

export type ApiMarketTrends = {
  summary: { per_area: string; change: number; transactions: number };
  monthly: { month: string; count: number; per_area: number; label: string }[];
};

export type ApiPage = {
  slug: string;
  title: string;
  excerpt?: string | null;
  body?: string | null;
  updated_at?: string | null;
};

export type ApiSearchOptions = {
  purposes?: ApiOption[];
  categories?: ApiOption[];
  types?: (ApiOption & { category: string })[];
  completion?: ApiOption[];
  furnishing?: ApiOption[];
  amenities?: ApiOption[];
  sorts?: ApiOption[];
  rent_frequencies?: ApiOption[];
  locations?: (ApiOption & { type: string })[];
  curated?: { slug: string; title: string; description?: string }[];
};

export type ApiSellOptions = {
  goals?: ApiOption[];
  furnishing?: ApiOption[];
  types?: (ApiOption<number> & { category: string })[];
  locations?: (ApiOption<number> & { type: string })[];
};

/** Filters as the API echoes them (`filters` on list/assist responses). */
export type ApiFilters = Partial<
  Record<
    | 'purpose'
    | 'category'
    | 'type'
    | 'location'
    | 'q'
    | 'beds'
    | 'min_price'
    | 'max_price',
    string
  >
>;

export function mapApiGuide(api: ApiGuide): Guide {
  return {
    id: api.slug,
    title: api.title,
    image: absoluteUrl(api.image),
    category: api.category ?? '',
    excerpt: htmlToText(api.excerpt),
    author: api.author ?? '',
    date: api.date ?? '',
    readTime: api.read_time ?? '',
    body: api.body ? htmlToText(api.body) : undefined,
  };
}

export function mapApiAward(api: ApiAward): Award {
  return {
    id: String(api.id),
    title: api.title,
    category: api.category,
    rank: api.rank,
    description: api.description ?? '',
    winner: api.winner,
    image: absoluteUrl(api.image),
  };
}

export function mapApiFloorPlan(api: ApiFloorPlan): FloorPlan {
  return {
    id: String(api.id),
    propertyId: api.slug,
    title: api.title,
    planUrl: absoluteUrl(api.plan) ?? api.plan,
    isPdf: !!api.is_pdf,
    location: api.location ?? '',
  };
}

export function mapApiMarketTrends(api: ApiMarketTrends): MarketTrends {
  return {
    summary: {
      perArea: api.summary?.per_area ?? '',
      change: api.summary?.change ?? 0,
      transactions: api.summary?.transactions ?? 0,
    },
    monthly: (api.monthly ?? []).map(m => ({
      month: m.month,
      count: m.count,
      perArea: m.per_area,
      label: m.label,
    })),
  };
}

export function mapApiPage(api: ApiPage): ContentPage {
  return {
    slug: api.slug,
    title: api.title,
    excerpt: api.excerpt ?? '',
    paragraphs: htmlToParagraphs(api.body),
    updatedAt: api.updated_at ?? '',
  };
}

function options<V>(list?: ApiOption<V>[]): Option[] {
  return (list ?? []).map(o => ({ value: String(o.value), label: o.label }));
}

export function mapApiSearchOptions(api: ApiSearchOptions): SearchOptions {
  return {
    purposes: options(api.purposes),
    categories: options(api.categories),
    types: (api.types ?? []).map(t => ({ ...t, value: String(t.value) })),
    completion: options(api.completion),
    furnishing: options(api.furnishing),
    amenities: options(api.amenities),
    sorts: options(api.sorts),
    rentFrequencies: options(api.rent_frequencies),
    locations: (api.locations ?? []).map(l => ({
      ...l,
      value: String(l.value),
    })),
    curated: (api.curated ?? []).map(c => ({
      slug: c.slug,
      title: c.title,
      description: c.description ?? '',
    })),
  };
}

export function mapApiSellOptions(api: ApiSellOptions): SellOptions {
  return {
    goals: options(api.goals),
    furnishing: options(api.furnishing),
    types: api.types ?? [],
    locations: api.locations ?? [],
  };
}

/** API filter echo -> app filters (used by search assist). */
export function mapApiFilters(api?: ApiFilters | null): PropertyFilters {
  if (!api) {
    return {};
  }
  const filters: PropertyFilters = {};
  if (api.purpose === 'sale' || api.purpose === 'rent') {
    filters.purpose = api.purpose;
  }
  if (api.category === 'residential' || api.category === 'commercial') {
    filters.category = api.category;
  }
  if (api.type) {
    filters.propertyTypes = [mapPropertyType(api.type) as PropertyType];
  }
  if (api.location) {
    filters.location = api.location;
  }
  if (api.q) {
    filters.query = api.q;
  }
  if (api.beds != null && api.beds !== '') {
    filters.bedrooms = [Number(api.beds)];
  }
  if (api.min_price) {
    filters.minPrice = Number(api.min_price);
  }
  if (api.max_price) {
    filters.maxPrice = Number(api.max_price);
  }
  return filters;
}
