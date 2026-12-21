export type PropertyCategory = 'residential' | 'commercial';
export type PropertyType =
  | 'apartment'
  | 'villa'
  | 'townhouse'
  | 'penthouse'
  | 'plot'
  | 'office'
  | 'shop';
export type CompletionStatus = 'ready' | 'off-plan';
export type Furnishing = 'furnished' | 'unfurnished';

export type Property = {
  id: string;
  title: string;
  price: number;
  currency: string;
  propertyType: PropertyType;
  category: PropertyCategory;
  bedrooms?: number;
  bathrooms?: number;
  areaSqft?: number;
  community: string;
  city: string;
  images: string[];
  description?: string;
  completion: CompletionStatus;
  furnishing?: Furnishing;
  amenities: string[];
  featured?: boolean;
  verified?: boolean;
  agentId: string;
  addedAt: string;
  latitude?: number;
  longitude?: number;
  /** Set on "Properties near me" results: distance from the user. */
  distanceKm?: number;
  /** API extras. */
  purpose?: PropertyPurpose;
  /** Display price from the API, e.g. "AED 240,000 / yr". */
  priceLabel?: string;
  /** Type as the API names it, e.g. "Hotel Apartment". */
  typeLabel?: string;
  reference?: string;
  tags?: string[];
  floorPlan?: string;
  details?: { label: string; value: string }[];
};

export type PropertyPurpose = 'sale' | 'rent';

export type Paginated<T> = {
  items: T[];
  page: number;
  lastPage: number;
  total: number;
  /** false when filters ran on the device, so `total` can't be known. */
  totalIsExact?: boolean;
};

export type Project = {
  id: string;
  name: string;
  developer: string;
  location: string;
  image: string;
  handover: string;
  paymentPlan: string;
  startingPrice: number;
  /** Units listed in the project; unknown on list endpoints. */
  listedCount?: number;
  status?: string;
  description?: string;
  images?: string[];
};

export type Agent = {
  id: string;
  name: string;
  agency: string;
  forSale: number;
  /** 0 when the API doesn't say. */
  yearsExperience: number;
  languages: string[];
  phone: string;
  email: string;
  whatsapp: string;
  avatarUrl?: string;
  verified?: boolean;
  designation?: string;
  brn?: string;
  bio?: string;
};

export type Location = {
  id: string;
  name: string;
  kind: 'city' | 'community';
  parent: string;
  /** Listings in the location; unknown on most endpoints. */
  count?: number;
  image?: string;
};

export type PropertyFilters = {
  query?: string;
  /** Location slug from search options (more precise than `query`). */
  location?: string;
  purpose?: PropertyPurpose;
  category?: PropertyCategory | 'all';
  propertyTypes?: PropertyType[];
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number[];
  bathrooms?: number[];
  minArea?: number;
  maxArea?: number;
  completion?: CompletionStatus | 'all';
  furnishing?: Furnishing | 'any';
  amenities?: string[];
  keywords?: string;
  verifiedOnly?: boolean;
  /** "Properties near me": the user's position; results sorted by distance. */
  near?: { latitude: number; longitude: number };
};

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';
