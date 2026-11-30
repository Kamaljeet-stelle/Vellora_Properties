import type { Location, Project, Property, PropertyFilters } from './property';

export type Option<V extends string | number = string> = {
  value: V;
  label: string;
};

export type HomeFeed = {
  properties: Property[];
  projects: Project[];
  locations: Location[];
  types: (Option & { category: string })[];
  guides: Guide[];
};

export type SearchOptions = {
  purposes: Option[];
  categories: Option[];
  types: (Option & { category: string })[];
  completion: Option[];
  furnishing: Option[];
  amenities: Option[];
  sorts: Option[];
  rentFrequencies: Option[];
  /** value = slug, type = building | community | emirate | sub_community. */
  locations: (Option & { type: string })[];
  curated: CuratedCollection[];
};

export type CuratedCollection = {
  slug: string;
  title: string;
  description: string;
};

export type SearchAssistResult = {
  /** The API's reading of the prompt. */
  filters: PropertyFilters;
  message?: string;
  results: Property[];
  total: number;
};

export type Developer = {
  id: string;
  name: string;
  logo?: string;
  description: string;
  projectCount: number;
};

export type Guide = {
  id: string;
  title: string;
  image?: string;
  category: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  /** Plain text (HTML stripped); only on detail. */
  body?: string;
};

export type Award = {
  id: string;
  title: string;
  category: string;
  rank: string;
  description: string;
  winner: string;
  image?: string;
};

export type FloorPlan = {
  id: string;
  propertyId: string;
  title: string;
  planUrl: string;
  isPdf: boolean;
  location: string;
};

export type MarketTrends = {
  summary: { perArea: string; change: number; transactions: number };
  monthly: { month: string; count: number; perArea: number; label: string }[];
};

export type ContentPage = {
  slug: string;
  title: string;
  excerpt: string;
  /** Plain-text paragraphs from the HTML body. */
  paragraphs: string[];
  updatedAt: string;
};

export type SellOptions = {
  goals: Option[];
  furnishing: Option[];
  types: (Option<number> & { category: string })[];
  locations: (Option<number> & { type: string })[];
};

export type ValuationRequest = {
  name: string;
  email: string;
  phone: string;
  goal: 'sell' | 'rent';
  rentFrequency?: 'yearly' | 'monthly';
  locationId: number;
  propertyTypeId: number;
  bedrooms?: number;
  areaSqft?: number;
  expectedPrice?: number;
  furnishing?: string;
  urgency?: string;
  message?: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export type AlertFrequency = 'instant' | 'daily' | 'weekly' | 'off';

export type SavedSearch = {
  id: string;
  label: string;
  filters: PropertyFilters;
  createdAt: string;
  alertFrequency?: AlertFrequency;
  active?: boolean;
};

export type DisplayPreferences = {
  currency: string;
  areaUnit: string;
  locale: string;
};
