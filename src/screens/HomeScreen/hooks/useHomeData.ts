import { useMemo } from 'react';
import { useAsyncData } from '../../../hooks';
import {
  fetchLocationsService,
  fetchProjectsService,
} from '../../../services/catalog.services';
import { fetchPropertiesService } from '../../../services/property.services';
import type { MarketSegment } from '../../../constants/appConstants';
import { buildHomeSections, type HomeData } from '../data';

async function loadHomeData(): Promise<HomeData> {
  const [properties, projects, locations] = await Promise.all([
    fetchPropertiesService(),
    fetchProjectsService(),
    fetchLocationsService(),
  ]);
  return { properties, projects, locations };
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
