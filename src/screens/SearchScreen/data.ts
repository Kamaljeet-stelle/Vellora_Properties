import type { Location, Project } from '../../types';

export type SearchRow =
  | { kind: 'recent'; key: string; term: string }
  | { kind: 'location'; key: string; location: Location };

export type SearchSection = { key: string; title: string; data: SearchRow[] };

export function locationSubtitle(location: Location): string {
  return `${location.kind === 'city' ? 'City' : 'Community'} · ${
    location.parent
  }`;
}

/** Off-plan projects matching the typed query (name, developer or area). */
export function filterProjects(projects: Project[], query: string): Project[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return projects;
  }
  return projects.filter(p =>
    `${p.name} ${p.developer} ${p.location}`.toLowerCase().includes(q),
  );
}

/** The API knows hundreds of buildings and communities; show the best few. */
const MAX_LOCATION_ROWS = 30;

/**
 * Recent searches + locations narrowed by the typed query. With no query,
 * only cities (emirates) are shown as "Popular Locations".
 */
export function buildSearchSections(
  query: string,
  recent: string[],
  locations: Location[],
): SearchSection[] {
  const q = query.trim().toLowerCase();
  const matches = (text: string) => !q || text.toLowerCase().includes(q);
  const recentRows: SearchRow[] = recent
    .filter(matches)
    .map(term => ({ kind: 'recent', key: `r-${term}`, term }));
  const candidates = q
    ? locations.filter(l => matches(l.name) || matches(l.parent))
    : locations.filter(l => l.kind === 'city');
  const locationRows: SearchRow[] = candidates
    .slice(0, MAX_LOCATION_ROWS)
    .map(location => ({ kind: 'location', key: `l-${location.id}`, location }));
  return [
    { key: 'recent', title: 'Recent Searches', data: recentRows },
    {
      key: 'locations',
      title: q ? 'Locations' : 'Popular Locations',
      data: locationRows,
    },
  ].filter(section => section.data.length > 0);
}
