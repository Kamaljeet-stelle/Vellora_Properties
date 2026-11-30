import type { Developer, Location, Project } from '../../types';
import {
  absoluteUrl,
  htmlToText,
  parseAmount,
  parseCompactAmount,
  slugFromHref,
} from './parse';

/** GET /projects item, /home projects[], GET /projects/{slug} `data`. */
export type ApiProject = {
  id: number;
  slug?: string | null;
  href: string;
  title: string;
  meta?: string | null;
  price?: string | null;
  handover?: string | null;
  paymentPlan?: string | null;
  payment_plan?: string | null;
  unitType?: string | null;
  location?: string | null;
  full_location?: string | null;
  statusLabel?: string | null;
  developer?: string | { name?: string | null } | null;
  image?: string | null;
  images?: string[] | null;
  description?: string | null;
  starting_price?: string | null;
  launch_price_aed?: number | null;
};

export type ApiHomeLocation = {
  name: string;
  slug: string;
  image?: string | null;
  href?: string;
};

export type ApiOptionLocation = {
  value: string | number;
  label: string;
  type: string;
};

export type ApiDeveloper = {
  id?: number;
  name: string;
  slug: string;
  logo?: string | null;
  description?: string | null;
  /** Project count on the list endpoint. */
  projects?: number;
  email?: string | null;
  phone?: string | null;
  website?: string | null;
};

function developerName(dev: ApiProject['developer']): string {
  if (!dev) {
    return '';
  }
  return typeof dev === 'string' ? dev : dev.name ?? '';
}

export function mapApiProject(api: ApiProject, listedCount?: number): Project {
  const images = (api.images ?? [])
    .map(absoluteUrl)
    .filter((url): url is string => !!url);
  return {
    id: api.slug || slugFromHref(api.href),
    name: api.title,
    developer: developerName(api.developer),
    location: api.full_location ?? api.location ?? api.meta ?? '',
    image: absoluteUrl(api.image) ?? images[0] ?? '',
    images,
    handover: (api.handover ?? '').replace(/^handover\s*/i, '') || '—',
    paymentPlan: api.paymentPlan ?? api.payment_plan ?? '—',
    startingPrice:
      api.launch_price_aed ??
      parseAmount(api.starting_price) ??
      parseCompactAmount(api.price) ??
      0,
    listedCount,
    status: api.statusLabel ?? undefined,
    description: api.description ? htmlToText(api.description) : undefined,
  };
}

export function mapHomeLocation(api: ApiHomeLocation): Location {
  return {
    id: api.slug,
    name: api.name,
    kind: 'city',
    parent: 'UAE',
    image: absoluteUrl(api.image),
  };
}

/** "10 Oxford, JVC District 10, Dubai" -> name "10 Oxford", parent rest. */
export function mapOptionLocation(api: ApiOptionLocation): Location {
  const [name, ...rest] = api.label.split(',').map(s => s.trim());
  return {
    id: String(api.value),
    name,
    kind: api.type === 'emirate' ? 'city' : 'community',
    parent: rest.length ? rest.join(', ') : 'UAE',
  };
}

export function mapApiDeveloper(api: ApiDeveloper): Developer {
  return {
    id: api.slug,
    name: api.name,
    logo: absoluteUrl(api.logo),
    description: htmlToText(api.description),
    projectCount: api.projects ?? 0,
  };
}
