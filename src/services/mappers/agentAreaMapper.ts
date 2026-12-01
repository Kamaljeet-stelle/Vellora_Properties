import type {
  AgentAccountProfile,
  AgentLeadSummary,
  AgentPerformance,
  AgentProject,
  AgentVerificationStatus,
  ChecklistItem,
  EditableProject,
  PerformanceRow,
} from '../../types';
import { slugFromHref, statusTag } from './accountAreaMapper';

/* Maps welvorra.com /agent/* page props (snake_case) to app types. */

type Id = string | number;
const str = (v: unknown): string | undefined =>
  v == null || v === '' ? undefined : String(v);
const num = (v: unknown): number => (Number.isFinite(Number(v)) ? Number(v) : 0);
const text = (v: unknown) => (v == null ? '' : String(v));

const STATUSES: AgentVerificationStatus[] = ['unverified', 'pending', 'verified'];
export function verificationStatus(v: unknown): AgentVerificationStatus {
  return STATUSES.find(s => s === v) ?? 'unverified';
}

export type ApiChecklist = { label?: string; hint?: string; done?: boolean };
export function mapChecklist(list?: ApiChecklist[]): ChecklistItem[] {
  return (list ?? []).map(c => ({
    label: c.label ?? '',
    hint: c.hint ?? '',
    done: !!c.done,
  }));
}

export type ApiAgentLead = {
  id: Id;
  name?: string;
  source?: string;
  source_label?: string;
  subject?: string | null;
  received?: string;
  status?: string;
  status_label?: string;
};
export function mapAgentLead(l: ApiAgentLead): AgentLeadSummary {
  return {
    id: String(l.id),
    name: l.name ?? 'Someone',
    source: str(l.source_label ?? l.source),
    subject: str(l.subject),
    received: str(l.received),
    status: statusTag(l.status, l.status_label),
  };
}

export type ApiAgentProject = {
  id: Id;
  name?: string;
  cover?: string | null;
  location?: string;
  handover?: string;
  payment_plan?: string;
  status_label?: string;
  is_active?: boolean;
  is_featured?: boolean;
  href?: string | null;
};
export function mapAgentProject(p: ApiAgentProject): AgentProject {
  return {
    id: String(p.id),
    name: p.name ?? 'Untitled project',
    cover: str(p.cover),
    location: str(p.location),
    handover: str(p.handover),
    paymentPlan: str(p.payment_plan),
    statusLabel: str(p.status_label),
    isActive: p.is_active !== false,
    isFeatured: !!p.is_featured,
    href: str(p.href),
  };
}

export type ApiEditableProject = {
  id: Id;
  name?: string;
  developer_id?: number | null;
  location_id?: number | null;
  status?: string | null;
  launch_price?: number | string | null;
  handover?: string | null;
  payment_plan?: string | null;
  completion_percent?: number | string | null;
  bedrooms_min?: number | string | null;
  bedrooms_max?: number | string | null;
  unit_types?: string[] | null;
  description?: string | null;
  is_active?: boolean;
  is_featured?: boolean;
  cover_url?: string | null;
  brochure_url?: string | null;
  images?: { id: Id; url: string }[];
};
export function mapEditableProject(p: ApiEditableProject): EditableProject {
  return {
    id: String(p.id),
    coverUrl: str(p.cover_url),
    brochureUrl: str(p.brochure_url),
    images: (p.images ?? []).map(i => ({ id: String(i.id), url: i.url })),
    values: {
      name: text(p.name),
      developerId: p.developer_id ?? undefined,
      locationId: p.location_id ?? undefined,
      status: p.status ?? 'launched',
      launchPrice: text(p.launch_price),
      handover: text(p.handover),
      paymentPlan: text(p.payment_plan),
      completionPercent: text(p.completion_percent),
      bedroomsMin: text(p.bedrooms_min),
      bedroomsMax: text(p.bedrooms_max),
      unitTypes: (p.unit_types ?? []).map(String),
      description: text(p.description),
      isActive: p.is_active !== false,
      isFeatured: !!p.is_featured,
    },
  };
}

type ApiRow = { label?: string; value?: number };
const rows = (list?: ApiRow[]): PerformanceRow[] =>
  (list ?? []).map(r => ({ label: r.label ?? '', value: num(r.value) }));

export type ApiPerformance = {
  period?: string;
  periods?: { value: string; label: string }[];
  kpis?: Partial<AgentPerformance['kpis']>;
  trend?: ApiRow[];
  bySource?: ApiRow[];
  byStatus?: ApiRow[];
  listingsByStatus?: ApiRow[];
  topListings?: {
    id: Id;
    title?: string;
    href?: string | null;
    reference?: string;
    views?: number;
    leads?: number;
    status?: string;
    status_label?: string;
  }[];
  checklist?: ApiChecklist[];
};
export function mapPerformance(p: ApiPerformance): AgentPerformance {
  const k = p.kpis ?? {};
  return {
    period: p.period ?? '30d',
    periods: p.periods ?? [],
    kpis: {
      leads: num(k.leads),
      leadsChange: k.leadsChange ?? null,
      responseRate: num(k.responseRate),
      conversionRate: num(k.conversionRate),
      views: num(k.views),
      leadsPerHundredViews: num(k.leadsPerHundredViews),
    },
    trend: rows(p.trend),
    bySource: rows(p.bySource),
    byStatus: rows(p.byStatus),
    listingsByStatus: rows(p.listingsByStatus),
    topListings: (p.topListings ?? []).map(t => ({
      id: String(t.id),
      title: t.title ?? 'Listing',
      slug: slugFromHref(t.href),
      reference: str(t.reference),
      views: num(t.views),
      leads: num(t.leads),
      status: statusTag(t.status, t.status_label),
    })),
    checklist: mapChecklist(p.checklist),
  };
}

export type ApiAgentProfile = {
  name?: string;
  email?: string;
  phone?: string | null;
  avatar_url?: string | null;
  agency_id?: number | string | null;
  brn?: string | null;
  designation?: string | null;
  whatsapp?: string | null;
  languages?: string | null;
  bio?: string | null;
  verification?: string;
  requested_at?: string | null;
};
export function mapAgentProfile(p: ApiAgentProfile): AgentAccountProfile {
  return {
    name: text(p.name),
    email: text(p.email),
    phone: text(p.phone),
    avatarUrl: str(p.avatar_url),
    agencyId: p.agency_id != null ? String(p.agency_id) : undefined,
    brn: text(p.brn),
    designation: text(p.designation),
    whatsapp: text(p.whatsapp),
    languages: text(p.languages)
      .split(',')
      .map(l => l.trim())
      .filter(Boolean),
    bio: text(p.bio),
    verification: verificationStatus(p.verification),
    requestedAt: str(p.requested_at),
  };
}
