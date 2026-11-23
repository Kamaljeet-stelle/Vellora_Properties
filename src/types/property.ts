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
  listedCount: number;
};

export type Agent = {
  id: string;
  name: string;
  agency: string;
  forSale: number;
  yearsExperience: number;
  languages: string[];
  phone: string;
  email: string;
  whatsapp: string;
};

export type Location = {
  id: string;
  name: string;
  kind: 'city' | 'community';
  parent: string;
  count: number;
  image?: string;
};

export type PropertyFilters = {
  query?: string;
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
};

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';
