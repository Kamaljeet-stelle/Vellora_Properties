import type { Agent } from '../../types';
import { absoluteUrl, slugFromHref } from './parse';

/** GET /brokers item and GET /brokers/{slug} `agent`. */
export type ApiBroker = {
  id: number;
  name: string;
  slug: string;
  avatar?: string | null;
  agency?: string | null;
  agency_logo?: string | null;
  is_verified?: boolean;
  sales?: number;
  href?: string;
  bio?: string | null;
  designation?: string | null;
  brn?: string | null;
  languages?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  email?: string | null;
};

/** `agent` embedded in GET /properties/{slug}. */
export type ApiListingAgent = {
  name: string;
  avatar?: string | null;
  agency?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  email?: string | null;
  brn?: string | null;
  /** "/api/mobile/brokers/agent-user-3" */
  href?: string | null;
};

/** Agent fields flattened onto property cards. */
export type ApiCardAgent = {
  agentName?: string | null;
  agentRole?: string | null;
  agencyName?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  email?: string | null;
};

function digits(phone?: string | null): string {
  return (phone ?? '').replace(/[^\d]/g, '');
}

function splitLanguages(text?: string | null): string[] {
  return (text ?? '')
    .split(',')
    .map(l => l.trim())
    .filter(Boolean);
}

export function mapApiBroker(api: ApiBroker): Agent {
  return {
    id: api.slug || slugFromHref(api.href) || String(api.id),
    name: api.name,
    agency: api.agency ?? '',
    forSale: api.sales ?? 0,
    yearsExperience: 0,
    languages: splitLanguages(api.languages),
    phone: api.phone ?? '',
    email: api.email ?? '',
    whatsapp: digits(api.whatsapp || api.phone),
    avatarUrl: absoluteUrl(api.avatar),
    verified: api.is_verified,
    designation: api.designation ?? undefined,
    brn: api.brn ?? undefined,
    bio: api.bio ?? undefined,
  };
}

export function mapListingAgent(
  api: ApiListingAgent,
  fallbackId: string,
): Agent {
  return {
    id: slugFromHref(api.href) || fallbackId,
    name: api.name,
    agency: api.agency ?? '',
    forSale: 0,
    yearsExperience: 0,
    languages: [],
    phone: api.phone ?? '',
    email: api.email ?? '',
    whatsapp: digits(api.whatsapp || api.phone),
    avatarUrl: absoluteUrl(api.avatar),
    brn: api.brn ?? undefined,
  };
}

/** Card agents have no broker slug, so they get a listing-scoped id. */
export function mapCardAgent(
  api: ApiCardAgent,
  propertyId: string,
): Agent | null {
  if (!api.agentName) {
    return null;
  }
  return {
    id: listingAgentId(propertyId),
    name: api.agentName,
    agency: api.agencyName ?? api.agentRole ?? '',
    forSale: 0,
    yearsExperience: 0,
    languages: [],
    phone: api.phone ?? '',
    email: api.email ?? '',
    whatsapp: digits(api.whatsapp || api.phone),
  };
}

const LISTING_AGENT_PREFIX = 'listing:';

export function listingAgentId(propertyId: string): string {
  return `${LISTING_AGENT_PREFIX}${propertyId}`;
}

/** True for ids made by mapCardAgent (no broker profile to fetch). */
export function isListingAgentId(id: string): boolean {
  return id.startsWith(LISTING_AGENT_PREFIX);
}
