export {
  MARKET_SEGMENTS,
  type MarketSegment,
} from '../../constants/appConstants';
import { sortProperties } from '../../services/propertyQuery';
import type { Location, Project, Property, PropertyType } from '../../types';

import type { MarketSegment } from '../../constants/appConstants';

export type HomeCategory = { type: PropertyType; label: string };

const RESIDENTIAL_CATEGORIES: HomeCategory[] = [
  { type: 'apartment', label: 'Apartments' },
  { type: 'villa', label: 'Villas' },
  { type: 'townhouse', label: 'Townhouses' },
  { type: 'penthouse', label: 'Penthouses' },
  { type: 'plot', label: 'Plots' },
];

const COMMERCIAL_CATEGORIES: HomeCategory[] = [
  { type: 'office', label: 'Offices' },
  { type: 'shop', label: 'Shops' },
];

export function categoriesFor(segment: MarketSegment): HomeCategory[] {
  return segment === 'commercial'
    ? COMMERCIAL_CATEGORIES
    : RESIDENTIAL_CATEGORIES;
}

export { segmentFilters } from '../../utils/segments';

export const SEGMENT_TITLES: Record<
  MarketSegment,
  { featured: string; latest: string }
> = {
  buy: { featured: 'Featured For Sale', latest: 'Just Listed' },
  commercial: { featured: 'Featured Commercial', latest: 'Latest Commercial' },
  projects: { featured: 'Featured Projects', latest: 'New Projects' },
};

export type HomeData = {
  properties: Property[];
  projects: Project[];
  locations: Location[];
};

export type HomeSections = {
  featured: Property[];
  justListed: Property[];
  projects: Project[];
  popularLocations: Location[];
};

const EMPTY_SECTIONS: HomeSections = {
  featured: [],
  justListed: [],
  projects: [],
  popularLocations: [],
};

export function buildHomeSections(
  data: HomeData | null,
  segment: MarketSegment = 'buy',
): HomeSections {
  if (!data) {
    return EMPTY_SECTIONS;
  }
  const inSegment =
    segment === 'projects'
      ? []
      : data.properties.filter(p =>
          segment === 'commercial'
            ? p.category === 'commercial'
            : p.category === 'residential',
        );
  const featured = inSegment.filter(p => p.featured || p.verified);
  return {
    featured: (featured.length ? featured : inSegment).slice(0, 8),
    justListed: sortProperties(inSegment, 'newest').slice(0, 5),
    projects: data.projects,
    popularLocations: data.locations.filter(l => !!l.image),
  };
}
