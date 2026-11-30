import { useMemo } from 'react';
import { useAsyncData } from '../../../hooks';
import {
  fetchHomeService,
  fetchPropertiesService,
} from '../../../services/property.services';
import type { MarketSegment } from '../../../constants/appConstants';
import { buildHomeSections, type HomeData } from '../data';

/**
 * GET /home has residential listings only, so commercial listings come from
 * GET /properties?category=commercial.
 */
async function loadHomeData(): Promise<HomeData> {
  const [home, commercial] = await Promise.all([
    fetchHomeService(),
    fetchPropertiesService({ category: 'commercial' }),
  ]);
  const ids = new Set(home.properties.map(p => p.id));
  return {
    properties: [
      ...home.properties,
      ...commercial.filter(p => !ids.has(p.id)),
    ],
    projects: home.projects,
    locations: home.locations,
  };
}

/** Home feed: featured, locations, projects and newest listings. */
export function useHomeData(segment: MarketSegment) {
  const { data, loading, refreshing, error, refresh } =
    useAsyncData(loadHomeData);
  const sections = useMemo(
    () => buildHomeSections(data, segment),
    [data, segment],
  );
  return { sections, hasData: !!data, loading, refreshing, error, refresh };
}
