/*
 * Buyer & owner account area, matching welvorra.com's /buyer/* and /owner/*
 * pages. Buyer data comes from /api/mobile/*; owner data from the website's
 * /owner/* routes, which answer JSON as { component, props }.
 */

import type { Option } from './content';
import type { Property } from './property';

export type UserRole = 'buyer' | 'owner' | 'agent' | 'admin';

/** Whose listings/leads pages: /owner/* or /agent/* (same website pages). */
export type ListingArea = 'owner' | 'agent';

export type CountedOption = Option & { count: number };

/** A status pill: `value` drives the colour, `label` is the text. */
export type StatusTag = { value: string; label: string };

// Buyer

export type BuyerStats = {
  favourites: number;
  searches: number;
  /** Saved searches with alerts switched on. */
  alerts: number;
  enquiries: number;
  unread: number;
};

export type AccountSavedSearch = {
  id: string;
  name: string;
  summary: string;
  newThisWeek: number;
  isActive: boolean;
  alertFrequency: string;
  alertLabel: string;
  matches: number;
  /** Website search URL, e.g. /for-sale/property/uae?beds=2 */
  url: string;
  created?: string;
};

export type AccountEnquiry = {
  id: string;
  subject?: { title: string; image?: string; slug?: string; meta?: string };
  source: string;
  sentAgo?: string;
  sent?: string;
  message?: string;
  status: StatusTag;
  agent?: { name: string; phone?: string; email?: string };
};

export type AccountNotification = {
  id: string;
  kind: 'alert' | 'lead' | 'listing' | string;
  title: string;
  message?: string;
  time?: string;
  read: boolean;
};

export type BuyerDashboard = {
  stats: BuyerStats;
  /** Recently saved listings. */
  favourites: Property[];
  searches: AccountSavedSearch[];
  enquiries: AccountEnquiry[];
  notifications: AccountNotification[];
  /** Website-only list: "New for your searches" or "Recommended for you". */
  recommended: Property[];
};

export type BuyerPreferences = {
  currency: string;
  areaUnit: string;
  currencies: Option[];
  areaUnits: Option[];
  frequencies: Option[];
};

// Owner

export type OwnerStats = {
  active: number;
  pending: number;
  total: number;
  views: number;
  enquiries: number;
  newEnquiries: number;
  agentRequests: number;
};

export type OwnerPropertySummary = {
  id: string;
  title: string;
  cover?: string;
  location?: string;
  reference?: string;
  price?: string;
  views: number;
  enquiries: number;
  status: StatusTag;
  /** "Needs your attention" rows: why it was sent back. */
  note?: string;
};

export type OwnerRecentEnquiry = {
  id: string;
  name: string;
  subject?: string;
  received?: string;
  status: StatusTag;
};

export type OwnerDashboard = {
  stats: OwnerStats;
  properties: OwnerPropertySummary[];
  recentEnquiries: OwnerRecentEnquiry[];
  attention: OwnerPropertySummary[];
};

/** Row actions the backend allows for a listing. */
export type ListingAction = 'submit' | 'withdraw' | 'sold' | 'rented' | 'relist';

export type OwnerListing = {
  id: string;
  slug?: string;
  title: string;
  cover?: string;
  price?: string;
  location?: string;
  type?: string;
  reference?: string;
  views: number;
  leads: number;
  updatedAt?: string;
  status: StatusTag;
  rejectionReason?: string;
  actions: ListingAction[];
};

export type PageList<T> = {
  items: T[];
  page: number;
  lastPage: number;
  total: number;
};

export type OwnerListingsPage = PageList<OwnerListing> & {
  statusTabs: CountedOption[];
  /** All listings on the account, regardless of the status tab. */
  overallTotal: number;
};

export type OwnerLead = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  sourceLabel?: string;
  received?: string;
  subject?: string;
  subjectSlug?: string;
  reference?: string;
  status: StatusTag;
  notes?: string;
};

export type OwnerLeadsPage = PageList<OwnerLead> & {
  statusTabs: CountedOption[];
  statuses: Option[];
  sources: Option[];
  overallTotal: number;
};

export type AgentChoice = {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
  designation?: string;
  agency?: string;
  isVerified: boolean;
  listings: number;
};

export type AgentRequest = {
  id: string;
  propertyTitle?: string;
  agentName?: string;
  agentAgency?: string;
  agentPhone?: string;
  sentAgo?: string;
  message?: string;
  status: StatusTag;
};

export type AgentRequestsPage = PageList<AgentRequest> & {
  agents: AgentChoice[];
  properties: Option[];
  defaults: { propertyId?: string; agentId?: string; phone?: string };
};

export type ListingFormOptions = {
  types: Option<number>[];
  locations: (Option<number> & { type?: string })[];
  completion: Option[];
  furnishing: Option[];
  amenities: Option<number>[];
  saleTypes: Option[];
  projects: Option<number>[];
};

/** Values of the Add/Edit property form (website field names in comments). */
export type ListingFormValues = {
  title: string;
  description: string;
  propertyTypeId?: number; // property_type_id
  locationId?: number; // location_id
  price: string;
  completionStatus: string; // completion_status
  address: string;
  permitNumber: string; // permit_number
  bedrooms: string;
  bathrooms: string;
  areaSqft: string; // area_sqft
  furnishing: string;
  amenities: number[]; // amenities[]
  saleType: string; // sale_type
  projectId?: number; // project_id
  handover: string;
  paymentPlan: string; // payment_plan
  serviceCharge: string; // service_charge
  videoUrl: string; // video_url
  latitude: string;
  longitude: string;
  isDistressed: boolean; // is_distressed
};

/** A local photo picked on the device (react-native-image-picker asset). */
export type PickedPhoto = { uri: string; name: string; type: string };

export type ListingFormPhotos = {
  cover?: PickedPhoto; // cover_image
  floorPlan?: PickedPhoto; // floor_plan
  gallery: PickedPhoto[]; // gallery[]
  removedImageIds: string[]; // removed_images[]
};

/** An existing listing loaded for editing. */
export type EditableListing = {
  id: string;
  reference?: string;
  statusLabel?: string;
  rejectionReason?: string;
  coverUrl?: string;
  floorPlanUrl?: string;
  images: { id: string; url: string }[];
  values: ListingFormValues;
};

// Agent (welvorra.com /agent/*)

export type AgentVerificationStatus = 'unverified' | 'pending' | 'verified';

export type ChecklistItem = { label: string; hint: string; done: boolean };

export type AgentLeadSummary = {
  id: string;
  name: string;
  source?: string;
  subject?: string;
  received?: string;
  status: StatusTag;
};

export type AgentDashboard = {
  stats: {
    active: number;
    pending: number;
    newLeads: number;
    leadsThisMonth: number;
    views: number;
  };
  recentLeads: AgentLeadSummary[];
  /** Listings sent back ("Fix & submit"). */
  attention: OwnerPropertySummary[];
  verification: {
    status: AgentVerificationStatus;
    brn?: string;
    agency?: string;
  };
  checklist: ChecklistItem[];
};

export type AgentProject = {
  id: string;
  name: string;
  cover?: string;
  location?: string;
  handover?: string;
  paymentPlan?: string;
  statusLabel?: string;
  isActive: boolean;
  isFeatured: boolean;
  /** Public page, e.g. /new-projects/some-slug */
  href?: string;
};

export type ProjectFormOptions = {
  statuses: Option[];
  developers: Option<number>[];
  locations: (Option<number> & { type?: string })[];
  unitTypes: Option[];
};

/** Add/Edit project form (website field names in comments). */
export type ProjectFormValues = {
  name: string;
  developerId?: number; // developer_id
  locationId?: number; // location_id
  status: string;
  launchPrice: string; // launch_price
  handover: string;
  paymentPlan: string; // payment_plan
  completionPercent: string; // completion_percent
  bedroomsMin: string; // bedrooms_min
  bedroomsMax: string; // bedrooms_max
  unitTypes: string[]; // unit_types[]
  description: string;
  isActive: boolean; // is_active: "Show on New Projects"
  isFeatured: boolean; // is_featured: "Featured card"
};

export type ProjectFormFiles = {
  cover?: PickedPhoto; // cover_image (≤5 MB)
  brochure?: PickedPhoto; // brochure PDF (≤20 MB)
  gallery: PickedPhoto[]; // gallery[] (each ≤5 MB)
};

export type EditableProject = {
  id: string;
  coverUrl?: string;
  brochureUrl?: string;
  images: { id: string; url: string }[];
  values: ProjectFormValues;
};

export type PerformanceRow = { label: string; value: number };

export type AgentPerformance = {
  period: string;
  periods: Option[];
  kpis: {
    leads: number;
    /** % vs previous period; null when there is no earlier period. */
    leadsChange: number | null;
    responseRate: number;
    conversionRate: number;
    views: number;
    leadsPerHundredViews: number;
  };
  trend: PerformanceRow[];
  bySource: PerformanceRow[];
  byStatus: PerformanceRow[];
  listingsByStatus: PerformanceRow[];
  topListings: {
    id: string;
    title: string;
    slug?: string;
    reference?: string;
    views: number;
    leads: number;
    status: StatusTag;
  }[];
  checklist: ChecklistItem[];
};

export type AgentAccountProfile = {
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  agencyId?: string;
  brn: string;
  designation: string;
  whatsapp: string;
  /** Comma-separated on the server, e.g. "English, Arabic". */
  languages: string[];
  bio: string;
  verification: AgentVerificationStatus;
  requestedAt?: string;
};

/** Languages offered by the website's Agent Profile form. */
export const AGENT_LANGUAGES = [
  'English',
  'Arabic',
  'Hindi',
  'Urdu',
  'Russian',
  'Chinese',
  'French',
  'German',
  'Spanish',
  'Tagalog',
  'Persian',
  'Punjabi',
  'Malayalam',
  'Tamil',
  'Bengali',
  'Turkish',
  'Italian',
  'Portuguese',
] as const;
