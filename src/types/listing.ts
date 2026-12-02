import type {
  CompletionStatus,
  Furnishing,
  PropertyCategory,
  PropertyType,
} from './property';

export type ListingStatus = 'under-review' | 'live' | 'rejected' | 'sold';

export type SellDraft = {
  category: PropertyCategory;
  propertyType?: PropertyType;
  community?: string;
  building?: string;
  title?: string;
  price?: string;
  area?: string;
  bedrooms?: number;
  bathrooms?: number;
  completion: CompletionStatus;
  furnishing: Furnishing;
  description?: string;
  photos: string[];
  amenities: string[];
  role: 'owner' | 'agent';
  contactName?: string;
  /** ISO code of the mobile number's country, e.g. "AE". */
  mobileCountry: string;
  /** National number digits, without the dial code. */
  mobile?: string;
  email?: string;
  authorised: boolean;
};

export type MyListing = {
  id: string;
  reference: string;
  title: string;
  price: number;
  image: string;
  status: ListingStatus;
  createdAt: string;
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export type Faq = { id: string; question: string; answer: string };
