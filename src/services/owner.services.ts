import { OWNER_ROUTES, listingAreaRoutes } from '../constants/apiConstants';
import type {
  AgentRequestsPage,
  ListingArea,
  EditableListing,
  ListingAction,
  ListingFormOptions,
  ListingFormPhotos,
  ListingFormValues,
  OwnerDashboard,
  OwnerLeadsPage,
  OwnerListingsPage,
} from '../types';
import {
  mapAgentChoice,
  mapAgentRequest,
  mapCounted,
  mapEditableListing,
  mapLeadRow,
  mapListingRow,
  mapOwnerProperty,
  mapOwnerRecentEnquiry,
  mapPaginator,
  type ApiAgentChoice,
  type ApiAgentRequest,
  type ApiEditableListing,
  type ApiLeadRow,
  type ApiListingRow,
  type ApiOwnerProperty,
  type ApiOwnerRecentEnquiry,
  type ApiPaginator,
} from './mappers/accountAreaMapper';

import { getPage, webWrite } from './webRoutes';

/*
 * Owner area = welvorra.com's /owner/* pages (no mobile API exists for them).
 * Reads and writes go through the website-route helpers in ./webRoutes.
 */

export { getFieldErrors } from './webRoutes';

// Dashboard

export async function fetchOwnerDashboardService(): Promise<OwnerDashboard> {
  const p = await getPage<{
    stats?: Partial<OwnerDashboard['stats']>;
    properties?: ApiOwnerProperty[];
    recentEnquiries?: ApiOwnerRecentEnquiry[];
    attention?: ApiOwnerProperty[];
  }>(OWNER_ROUTES.dashboard);
  const s = p.stats ?? {};
  return {
    stats: {
      active: s.active ?? 0,
      pending: s.pending ?? 0,
      total: s.total ?? 0,
      views: s.views ?? 0,
      enquiries: s.enquiries ?? 0,
      newEnquiries: s.newEnquiries ?? 0,
      agentRequests: s.agentRequests ?? 0,
    },
    properties: (p.properties ?? []).map(mapOwnerProperty),
    recentEnquiries: (p.recentEnquiries ?? []).map(mapOwnerRecentEnquiry),
    attention: (p.attention ?? []).map(mapOwnerProperty),
  };
}

// My properties

/*
 * Listings, the listing form and enquiries/leads are the same website pages
 * for owners (/owner/listings, /owner/enquiries) and agents (/agent/listings,
 * /agent/leads): `area` picks which. Defaults to owner.
 */

export async function fetchOwnerListingsService(
  query: { status?: string; search?: string; page?: number } = {},
  area: ListingArea = 'owner',
): Promise<OwnerListingsPage> {
  const p = await getPage<{
    listings?: ApiPaginator<ApiListingRow>;
    statusTabs?: { value: string; label: string; count?: number }[];
    total?: number;
  }>(listingAreaRoutes(area).listings, {
    status: query.status || undefined,
    search: query.search?.trim() || undefined,
    page: query.page,
  });
  return {
    ...mapPaginator(p.listings, mapListingRow),
    statusTabs: mapCounted(p.statusTabs),
    overallTotal: p.total ?? 0,
  };
}

export function changeListingStatusService(
  id: string,
  action: ListingAction,
  area: ListingArea = 'owner',
) {
  return webWrite(listingAreaRoutes(area).listingStatus(id), {
    _method: 'PATCH',
    action,
  });
}

export function deleteListingService(id: string, area: ListingArea = 'owner') {
  return webWrite(listingAreaRoutes(area).listing(id), { _method: 'DELETE' });
}

// Add / edit property

type ApiFormOptions = {
  types?: { value: number; label: string }[];
  locations?: { value: number; label: string; type?: string }[];
  completion?: { value: string; label: string }[];
  furnishing?: { value: string; label: string }[];
  amenities?: { value: number; label: string }[];
  saleTypes?: { value: string; label: string }[];
  projects?: { value: number; label: string }[];
};

function mapFormOptions(o: ApiFormOptions = {}): ListingFormOptions {
  return {
    types: o.types ?? [],
    locations: o.locations ?? [],
    completion: o.completion ?? [],
    furnishing: o.furnishing ?? [],
    amenities: o.amenities ?? [],
    saleTypes: o.saleTypes ?? [],
    projects: o.projects ?? [],
  };
}

/** Form options, plus the listing itself when `id` is given (edit). */
export async function fetchListingFormService(
  id?: string,
  area: ListingArea = 'owner',
): Promise<{
  options: ListingFormOptions;
  listing: EditableListing | null;
}> {
  const p = await getPage<{
    options?: ApiFormOptions;
    property?: ApiEditableListing | null;
  }>(
    id
      ? listingAreaRoutes(area).listingEdit(id)
      : listingAreaRoutes(area).listingCreate,
  );
  return {
    options: mapFormOptions(p.options),
    listing: p.property ? mapEditableListing(p.property) : null,
  };
}

/**
 * Create (no id) or update a property, as multipart like the website.
 * `submitForReview` = the "Submit for review" button; otherwise "Save draft".
 */
export async function saveListingService(input: {
  id?: string;
  values: ListingFormValues;
  photos: ListingFormPhotos;
  submitForReview: boolean;
  area?: ListingArea;
}): Promise<void> {
  const { id, values: v, photos, submitForReview, area = 'owner' } = input;
  const form = new FormData();
  const put = (name: string, value?: string | number | null) => {
    if (value != null && value !== '') {
      form.append(name, String(value));
    }
  };
  if (id) {
    form.append('_method', 'PUT');
  }
  form.append('purpose', 'sale');
  put('title', v.title.trim());
  put('description', v.description.trim());
  put('property_type_id', v.propertyTypeId);
  put('location_id', v.locationId);
  put('price', v.price);
  put('completion_status', v.completionStatus);
  put('address', v.address.trim());
  put('permit_number', v.permitNumber.trim());
  put('bedrooms', v.bedrooms);
  put('bathrooms', v.bathrooms);
  put('area_sqft', v.areaSqft);
  put('furnishing', v.furnishing);
  v.amenities.forEach(a => form.append('amenities[]', String(a)));
  put('sale_type', v.saleType);
  put('project_id', v.projectId);
  put('handover', v.handover.trim());
  put('payment_plan', v.paymentPlan.trim());
  put('service_charge', v.serviceCharge);
  put('video_url', v.videoUrl.trim());
  put('latitude', v.latitude.trim());
  put('longitude', v.longitude.trim());
  form.append('is_distressed', v.isDistressed ? '1' : '0');
  // React Native's FormData takes { uri, name, type } for files.
  const file = (name: string, p: { uri: string; name: string; type: string }) =>
    form.append(name, p as unknown as Blob);
  if (photos.cover) {
    file('cover_image', photos.cover);
  }
  if (photos.floorPlan) {
    file('floor_plan', photos.floorPlan);
  }
  photos.gallery.forEach(p => file('gallery[]', p));
  photos.removedImageIds.forEach(i => form.append('removed_images[]', i));
  if (submitForReview) {
    form.append('submit_for_review', '1');
  }
  const routes = listingAreaRoutes(area);
  await webWrite(id ? routes.listing(id) : routes.listings, form);
}

// Enquiries (leads)

export async function fetchOwnerEnquiriesService(
  query: { status?: string; source?: string; search?: string; page?: number } = {},
  area: ListingArea = 'owner',
): Promise<OwnerLeadsPage> {
  const p = await getPage<{
    leads?: ApiPaginator<ApiLeadRow>;
    statusTabs?: { value: string; label: string; count?: number }[];
    statuses?: { value: string; label: string }[];
    sources?: { value: string; label: string }[];
    total?: number;
  }>(listingAreaRoutes(area).leads, {
    status: query.status || undefined,
    source: query.source || undefined,
    search: query.search?.trim() || undefined,
    page: query.page,
  });
  return {
    ...mapPaginator(p.leads, mapLeadRow),
    statusTabs: mapCounted(p.statusTabs),
    statuses: p.statuses ?? [],
    sources: p.sources ?? [],
    overallTotal: p.total ?? 0,
  };
}

export function updateOwnerEnquiryService(
  id: string,
  patch: { status: string; notes: string },
  area: ListingArea = 'owner',
) {
  return webWrite(listingAreaRoutes(area).lead(id), {
    _method: 'PATCH',
    ...patch,
  });
}

// Sell with an agent

export async function fetchAgentRequestsService(page = 1): Promise<AgentRequestsPage> {
  const p = await getPage<{
    requests?: ApiPaginator<ApiAgentRequest>;
    agents?: ApiAgentChoice[];
    properties?: { value: string | number; label: string }[];
    defaults?: { property_id?: string | number | null; agent_id?: string | number | null; phone?: string | null };
  }>(OWNER_ROUTES.agentRequests, { page });
  const d = p.defaults ?? {};
  return {
    ...mapPaginator(p.requests, mapAgentRequest),
    agents: (p.agents ?? []).map(mapAgentChoice),
    properties: (p.properties ?? []).map(o => ({
      value: String(o.value),
      label: o.label,
    })),
    defaults: {
      propertyId: d.property_id != null ? String(d.property_id) : undefined,
      agentId: d.agent_id != null ? String(d.agent_id) : undefined,
      phone: d.phone ?? undefined,
    },
  };
}

export function sendAgentRequestService(input: {
  propertyId?: string;
  agentId?: string;
  phone: string;
  message?: string;
}) {
  return webWrite(OWNER_ROUTES.agentRequests, {
    goal: 'sell',
    property_id: input.propertyId ?? '',
    agent_id: input.agentId ?? '',
    phone: input.phone.trim(),
    message: input.message?.trim() ?? '',
  });
}

export function withdrawAgentRequestService(id: string) {
  return webWrite(OWNER_ROUTES.agentRequest(id), { _method: 'DELETE' });
}
