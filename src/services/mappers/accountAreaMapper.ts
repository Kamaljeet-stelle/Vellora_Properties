import type {
  AccountEnquiry,
  AccountNotification,
  AccountSavedSearch,
  AgentChoice,
  AgentRequest,
  CountedOption,
  EditableListing,
  ListingAction,
  OwnerLead,
  OwnerListing,
  OwnerPropertySummary,
  OwnerRecentEnquiry,
  PageList,
  StatusTag,
} from '../../types';

/*
 * Maps the website's buyer/owner page props (snake_case, Laravel paginators)
 * to app types. Field names come from welvorra.com's account pages.
 */

type Id = string | number;
const str = (v: unknown): string | undefined =>
  v == null || v === '' ? undefined : String(v);
const num = (v: unknown): number => (Number.isFinite(Number(v)) ? Number(v) : 0);

export function statusTag(value?: unknown, label?: unknown): StatusTag {
  const v = str(value) ?? 'unknown';
  return { value: v, label: str(label) ?? v.replace(/_/g, ' ') };
}

/** Laravel paginator { current_page, data, last_page, total } or mobile { data, meta }. */
export type ApiPaginator<A> = {
  data?: A[];
  current_page?: number;
  last_page?: number;
  total?: number;
  meta?: { current_page?: number; last_page?: number; total?: number };
};

export function mapPaginator<A, T>(
  p: ApiPaginator<A> | undefined,
  map: (a: A) => T,
): PageList<T> {
  const items = (p?.data ?? []).map(map);
  return {
    items,
    page: p?.current_page ?? p?.meta?.current_page ?? 1,
    lastPage: p?.last_page ?? p?.meta?.last_page ?? 1,
    total: p?.total ?? p?.meta?.total ?? items.length,
  };
}

export function mapCounted(list?: { value: Id; label: string; count?: number }[]): CountedOption[] {
  return (list ?? []).map(t => ({
    value: String(t.value),
    label: t.label,
    count: num(t.count),
  }));
}

/** "/property/some-slug.html" -> "some-slug" (the app's property id). */
export function slugFromHref(href?: string | null): string | undefined {
  const m = href?.match(/\/property\/([^/?#]+?)(?:\.html)?(?:[?#]|$)/);
  return m?.[1];
}

// Buyer

export type ApiSearchRow = {
  id: Id;
  name?: string;
  summary?: string;
  new_this_week?: number;
  is_active?: boolean;
  alert_frequency?: string;
  alert_label?: string;
  matches?: number;
  url?: string;
  created?: string;
};

export function mapSearchRow(s: ApiSearchRow): AccountSavedSearch {
  return {
    id: String(s.id),
    name: s.name ?? 'Saved search',
    summary: s.summary ?? '',
    newThisWeek: num(s.new_this_week),
    isActive: s.is_active !== false,
    alertFrequency: s.alert_frequency ?? 'daily',
    alertLabel: s.alert_label ?? s.alert_frequency ?? '',
    matches: num(s.matches),
    url: s.url ?? '',
    created: str(s.created),
  };
}

export type ApiEnquiryRow = {
  id: Id;
  subject?: { title?: string; image?: string; href?: string; meta?: string } | null;
  source?: string;
  sent_ago?: string;
  sent?: string;
  message?: string | null;
  status?: string;
  status_label?: string;
  agent?: { name?: string; phone?: string; email?: string } | null;
};

export function mapEnquiryRow(e: ApiEnquiryRow): AccountEnquiry {
  return {
    id: String(e.id),
    subject: e.subject
      ? {
          title: e.subject.title ?? 'Property',
          image: str(e.subject.image),
          slug: slugFromHref(e.subject.href),
          meta: str(e.subject.meta),
        }
      : undefined,
    source: e.source ?? '',
    sentAgo: str(e.sent_ago),
    sent: str(e.sent),
    message: str(e.message),
    status: statusTag(e.status, e.status_label),
    agent: e.agent?.name
      ? {
          name: e.agent.name,
          phone: str(e.agent.phone),
          email: str(e.agent.email),
        }
      : undefined,
  };
}

export type ApiNotificationRow = {
  id: Id;
  kind?: string;
  title?: string;
  message?: string;
  time?: string;
  read?: boolean;
  read_at?: string | null;
};

export function mapNotificationRow(n: ApiNotificationRow): AccountNotification {
  return {
    id: String(n.id),
    kind: n.kind ?? 'info',
    title: n.title ?? 'Notification',
    message: str(n.message),
    time: str(n.time),
    read: n.read ?? !!n.read_at,
  };
}

// Owner

export type ApiOwnerProperty = {
  id: Id;
  title?: string;
  cover?: string | null;
  location?: string;
  reference?: string;
  price?: string;
  views?: number;
  enquiries?: number;
  note?: string;
  status?: string;
  status_label?: string;
};

export function mapOwnerProperty(p: ApiOwnerProperty): OwnerPropertySummary {
  return {
    id: String(p.id),
    title: p.title ?? 'Untitled property',
    cover: str(p.cover),
    location: str(p.location),
    reference: str(p.reference),
    price: str(p.price),
    views: num(p.views),
    enquiries: num(p.enquiries),
    note: str(p.note),
    status: statusTag(p.status, p.status_label),
  };
}

export type ApiOwnerRecentEnquiry = {
  id: Id;
  name?: string;
  subject?: string | null;
  received?: string;
  status?: string;
  status_label?: string;
};

export function mapOwnerRecentEnquiry(e: ApiOwnerRecentEnquiry): OwnerRecentEnquiry {
  return {
    id: String(e.id),
    name: e.name ?? 'Someone',
    subject: str(e.subject),
    received: str(e.received),
    status: statusTag(e.status, e.status_label),
  };
}

const ACTIONS: ListingAction[] = ['submit', 'withdraw', 'sold', 'rented', 'relist'];

export type ApiListingRow = {
  id: Id;
  slug?: string;
  title?: string;
  cover?: string | null;
  price?: string;
  location?: string;
  type?: string;
  reference?: string;
  views?: number;
  leads?: number;
  updated_at?: string;
  status?: string;
  status_label?: string;
  rejection_reason?: string | null;
  actions?: string[];
};

export function mapListingRow(r: ApiListingRow): OwnerListing {
  return {
    id: String(r.id),
    slug: str(r.slug),
    title: r.title ?? 'Untitled property',
    cover: str(r.cover),
    price: str(r.price),
    location: str(r.location),
    type: str(r.type),
    reference: str(r.reference),
    views: num(r.views),
    leads: num(r.leads),
    updatedAt: str(r.updated_at),
    status: statusTag(r.status, r.status_label),
    rejectionReason: str(r.rejection_reason),
    actions: (r.actions ?? []).filter((a): a is ListingAction =>
      ACTIONS.includes(a as ListingAction),
    ),
  };
}

export type ApiLeadRow = {
  id: Id;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  source_label?: string;
  received?: string;
  subject?: string;
  subject_href?: string;
  reference?: string;
  status?: string;
  status_label?: string;
  notes?: string | null;
};

export function mapLeadRow(l: ApiLeadRow): OwnerLead {
  return {
    id: String(l.id),
    name: l.name ?? 'Someone',
    email: str(l.email),
    phone: str(l.phone),
    message: str(l.message),
    sourceLabel: str(l.source_label),
    received: str(l.received),
    subject: str(l.subject),
    subjectSlug: slugFromHref(l.subject_href),
    reference: str(l.reference),
    status: statusTag(l.status, l.status_label),
    notes: str(l.notes),
  };
}

export type ApiAgentChoice = {
  id: Id;
  name?: string;
  initials?: string;
  avatar?: string | null;
  designation?: string;
  agency?: string | null;
  isVerified?: boolean;
  listings?: number;
};

export function mapAgentChoice(a: ApiAgentChoice): AgentChoice {
  return {
    id: String(a.id),
    name: a.name ?? 'Agent',
    initials: a.initials ?? (a.name ?? 'A').charAt(0),
    avatar: str(a.avatar),
    designation: str(a.designation),
    agency: str(a.agency),
    isVerified: !!a.isVerified,
    listings: num(a.listings),
  };
}

export type ApiAgentRequest = {
  id: Id;
  property?: { title?: string } | null;
  agent?: { name?: string; agency?: string; phone?: string } | null;
  sent_ago?: string;
  message?: string | null;
  status?: string;
  status_label?: string;
};

export function mapAgentRequest(r: ApiAgentRequest): AgentRequest {
  return {
    id: String(r.id),
    propertyTitle: str(r.property?.title),
    agentName: str(r.agent?.name),
    agentAgency: str(r.agent?.agency),
    agentPhone: str(r.agent?.phone),
    sentAgo: str(r.sent_ago),
    message: str(r.message),
    status: statusTag(r.status, r.status_label),
  };
}

export type ApiEditableListing = {
  id: Id;
  reference?: string | null;
  status_label?: string;
  rejection_reason?: string | null;
  title?: string;
  description?: string;
  property_type_id?: number | null;
  location_id?: number | null;
  price?: number | string | null;
  completion_status?: string | null;
  address?: string | null;
  permit_number?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area_sqft?: number | string | null;
  furnishing?: string | null;
  cover_url?: string | null;
  floor_plan_url?: string | null;
  images?: { id: Id; url: string }[];
  amenities?: number[];
  sale_type?: string | null;
  project_id?: number | null;
  handover?: string | null;
  payment_plan?: string | null;
  service_charge?: number | string | null;
  video_url?: string | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
  is_distressed?: boolean;
};

const text = (v: unknown) => (v == null ? '' : String(v));

export function mapEditableListing(p: ApiEditableListing): EditableListing {
  return {
    id: String(p.id),
    reference: str(p.reference),
    statusLabel: str(p.status_label),
    rejectionReason: str(p.rejection_reason),
    coverUrl: str(p.cover_url),
    floorPlanUrl: str(p.floor_plan_url),
    images: (p.images ?? []).map(i => ({ id: String(i.id), url: i.url })),
    values: {
      title: text(p.title),
      description: text(p.description),
      propertyTypeId: p.property_type_id ?? undefined,
      locationId: p.location_id ?? undefined,
      price: text(p.price),
      completionStatus: p.completion_status ?? 'ready',
      address: text(p.address),
      permitNumber: text(p.permit_number),
      bedrooms: text(p.bedrooms),
      bathrooms: text(p.bathrooms),
      areaSqft: text(p.area_sqft),
      furnishing: text(p.furnishing),
      amenities: (p.amenities ?? []).map(Number),
      saleType: text(p.sale_type),
      projectId: p.project_id ?? undefined,
      handover: text(p.handover),
      paymentPlan: text(p.payment_plan),
      serviceCharge: text(p.service_charge),
      videoUrl: text(p.video_url),
      latitude: text(p.latitude),
      longitude: text(p.longitude),
      isDistressed: !!p.is_distressed,
    },
  };
}
