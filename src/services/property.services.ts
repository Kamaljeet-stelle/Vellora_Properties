import { API_ENDPOINTS, USE_MOCK_API } from '../constants/apiConstants';
import type {
  CuratedCollection,
  HomeFeed,
  Paginated,
  Property,
  PropertyFilters,
  SearchAssistResult,
  SearchOptions,
  SortOption,
} from '../types';
import { network } from './axiosConfig';
import { isListingAgentId } from './mappers/agentMapper';
import {
  mapApiProject,
  mapHomeLocation,
  type ApiHomeLocation,
  type ApiProject,
} from './mappers/catalogMapper';
import {
  mapApiFilters,
  mapApiGuide,
  mapApiSearchOptions,
  type ApiFilters,
  type ApiGuide,
  type ApiSearchOptions,
} from './mappers/contentMapper';
import {
  mapApiMapPin,
  mapApiPropertyCard,
  mapApiPropertyDetail,
  type ApiMapPin,
  type ApiPropertyCard,
  type ApiPropertyDetail,
} from './mappers/propertyMapper';
import {
  mockDelay,
  mockLocations,
  mockProjects,
  mockProperties,
} from './mock';
import { applyFilters, sortProperties } from './propertyQuery';
import { distanceKm } from '../utils/geo';

type ApiMeta = {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
};
type ApiPropertyList = {
  data?: ApiPropertyCard[];
  meta?: ApiMeta;
  map?: ApiMapPin[];
  filters?: ApiFilters;
};

const DEFAULT_SEARCH_LABEL = 'all of the uae';

const SORT_PARAM: Record<SortOption, string> = {
  popular: 'popular',
  newest: 'newest',
  'price-asc': 'price_asc',
  'price-desc': 'price_desc',
};

/**
 * Splits app filters into what GET /properties accepts (single type, single
 * bed count, price, location, text) and what has to be applied to the
 * returned page on the device. Furnishing and amenities are not on the
 * property cards, so they can't be applied at all yet.
 */
function splitFilters(filters: PropertyFilters, sort: SortOption) {
  const params: Record<string, string | number> = {
    purpose: filters.purpose ?? 'sale',
    sort: SORT_PARAM[sort],
  };
  const local: PropertyFilters = {};

  if (filters.category && filters.category !== 'all') {
    params.category = filters.category;
  }
  const types = filters.propertyTypes ?? [];
  if (types.length === 1) {
    params.type = types[0];
  } else if (types.length > 1) {
    local.propertyTypes = types;
  }
  if (filters.location) {
    params.location = filters.location;
  }
  const query = filters.query?.trim();
  if (query && query.toLowerCase() !== DEFAULT_SEARCH_LABEL) {
    params.q = query;
  }
  const beds = filters.bedrooms ?? [];
  // 0 = studio; 5 means "5+", which the API can't express.
  if (beds.length === 1 && beds[0] < 5) {
    params.beds = beds[0];
  } else if (beds.length) {
    local.bedrooms = beds;
  }
  if (filters.minPrice != null) {
    params.min_price = filters.minPrice;
  }
  if (filters.maxPrice != null) {
    params.max_price = filters.maxPrice;
  }

  if (filters.bathrooms?.length) {
    local.bathrooms = filters.bathrooms;
  }
  if (filters.minArea != null) {
    local.minArea = filters.minArea;
  }
  if (filters.maxArea != null) {
    local.maxArea = filters.maxArea;
  }
  if (filters.completion && filters.completion !== 'all') {
    local.completion = filters.completion;
  }
  if (filters.verifiedOnly) {
    local.verifiedOnly = true;
  }
  if (filters.keywords?.trim()) {
    local.keywords = filters.keywords;
  }
  return { params, local, hasLocal: Object.keys(local).length > 0 };
}

/** App filters as GET /properties query params (e.g. for saved searches). */
export function toApiFilterParams(
  filters: PropertyFilters,
): Record<string, string | number> {
  const { params } = splitFilters(filters, 'popular');
  delete params.sort;
  return params;
}

export async function fetchPropertyPageService(
  filters: PropertyFilters = {},
  sort: SortOption = 'popular',
  page = 1,
): Promise<Paginated<Property>> {
  if (filters.near) {
    return fetchNearbyPageService(filters, sort, page);
  }
  if (USE_MOCK_API) {
    const items = sortProperties(applyFilters(mockProperties, filters), sort);
    return mockDelay({ items, page: 1, lastPage: 1, total: items.length });
  }
  const { params, local, hasLocal } = splitFilters(filters, sort);
  const data = (await network.get(API_ENDPOINTS.properties, {
    params: { ...params, page },
  })) as ApiPropertyList;
  const mapped = (data?.data ?? []).map(mapApiPropertyCard);
  const items = hasLocal ? applyFilters(mapped, local) : mapped;
  return {
    items,
    page: data?.meta?.current_page ?? page,
    lastPage: data?.meta?.last_page ?? page,
    total: hasLocal ? items.length : data?.meta?.total ?? items.length,
    totalIsExact: !hasLocal,
  };
}

/** First page of results. Use fetchPropertyPageService for paging. */
export async function fetchPropertiesService(
  filters: PropertyFilters = {},
  sort: SortOption = 'popular',
): Promise<Property[]> {
  return (await fetchPropertyPageService(filters, sort)).items;
}

/**
 * Matching listing count for the Filters sheet. null when some filters are
 * applied on the device, because the server total would then be wrong.
 */
export async function countPropertiesService(
  filters: PropertyFilters,
): Promise<number | null> {
  if (USE_MOCK_API) {
    return applyFilters(mockProperties, filters).length;
  }
  if (splitFilters(filters, 'popular').hasLocal) {
    return null;
  }
  return (await fetchPropertyPageService(filters)).total;
}

/** Every pin for the map (the API returns all matches, not one page). */
export async function fetchMapPropertiesService(
  filters: PropertyFilters = {},
): Promise<Property[]> {
  if (USE_MOCK_API) {
    return mockDelay(applyFilters(mockProperties, filters));
  }
  const { params } = splitFilters(filters, 'popular');
  const data = (await network.get(API_ENDPOINTS.properties, {
    params: { ...params, view: 'map' },
  })) as ApiPropertyList;
  return (data?.map ?? [])
    .map(mapApiMapPin)
    .filter((p): p is Property => p !== null);
}

/** Similar listings arrive with the detail response; kept per property. */
const similarById = new Map<string, Property[]>();

export async function fetchPropertyService(
  id: string,
): Promise<Property | null> {
  if (USE_MOCK_API) {
    return mockDelay(mockProperties.find(p => p.id === id) ?? null);
  }
  const data = (await network.get(API_ENDPOINTS.property(id))) as {
    data?: ApiPropertyDetail;
    similar?: ApiPropertyCard[];
  };
  if (!data?.data) {
    return null;
  }
  similarById.set(id, (data.similar ?? []).map(mapApiPropertyCard));
  return mapApiPropertyDetail(data.data);
}

export async function fetchSimilarPropertiesService(
  property: Property,
): Promise<Property[]> {
  if (USE_MOCK_API) {
    const all = await fetchPropertiesService({ category: property.category });
    return all.filter(p => p.id !== property.id).slice(0, 6);
  }
  if (!similarById.has(property.id)) {
    await fetchPropertyService(property.id);
  }
  return similarById.get(property.id) ?? [];
}

/** Properties already loaded by id, so saved lists don't refetch on change. */
const propertyById = new Map<string, Property>();

/** Saved / contacted lists: loads each property; drops ones that are gone. */
export async function fetchPropertiesByIdsService(
  ids: string[],
): Promise<Property[]> {
  if (USE_MOCK_API) {
    return mockDelay(
      ids
        .map(id => mockProperties.find(p => p.id === id))
        .filter((p): p is Property => !!p),
    );
  }
  const results = await Promise.allSettled(
    ids.map(async id => {
      const cached = propertyById.get(id);
      if (cached) {
        return cached;
      }
      const property = await fetchPropertyService(id);
      if (property) {
        propertyById.set(id, property);
      }
      return property;
    }),
  );
  return results.flatMap(r =>
    r.status === 'fulfilled' && r.value ? [r.value] : [],
  );
}

/** "Properties near me" shows listings within this distance of the user. */
export const NEARBY_RADIUS_KM = 50;
const NEARBY_PAGE_SIZE = 10;
let nearbyCache: { key: string; pins: Property[] } | null = null;

/**
 * Every listing with map coordinates near the user, closest first (or by
 * price when that sort is picked). The API has no distance search, so this
 * uses the map pins, which include every match, and measures on the device.
 */
async function fetchNearbyPins(
  filters: PropertyFilters,
  sort: SortOption,
  fresh: boolean,
): Promise<Property[]> {
  const key = `${JSON.stringify(filters)}|${sort}`;
  if (!fresh && nearbyCache?.key === key) {
    return nearbyCache.pins;
  }
  const { near, ...rest } = filters;
  if (!near) {
    return [];
  }
  // The map request sends only server-side filters; card-only ones
  // (completion, area…) are applied once details load.
  const nearby = (await fetchMapPropertiesService(rest))
    .flatMap(p =>
      p.latitude != null && p.longitude != null
        ? [
            {
              ...p,
              distanceKm: distanceKm(near, {
                latitude: p.latitude,
                longitude: p.longitude,
              }),
            },
          ]
        : [],
    )
    .filter(p => p.distanceKm <= NEARBY_RADIUS_KM);
  const pins =
    sort === 'price-asc' || sort === 'price-desc'
      ? sortProperties(nearby, sort)
      : nearby.sort((a, b) => a.distanceKm - b.distanceKm);
  nearbyCache = { key, pins };
  return pins;
}

/** One page of "Properties near me", with full card details. */
async function fetchNearbyPageService(
  filters: PropertyFilters,
  sort: SortOption,
  page: number,
): Promise<Paginated<Property>> {
  // Page 1 = first load or pull-to-refresh: re-read the pins.
  const pins = await fetchNearbyPins(filters, sort, page === 1);
  const slice = pins.slice(
    (page - 1) * NEARBY_PAGE_SIZE,
    page * NEARBY_PAGE_SIZE,
  );
  const details = await fetchPropertiesByIdsService(slice.map(p => p.id));
  const byId = new Map(details.map(p => [p.id, p]));
  const full = slice.map(pin => ({
    ...(byId.get(pin.id) ?? pin),
    distanceKm: pin.distanceKm,
  }));
  const { local, hasLocal } = splitFilters(filters, sort);
  const items = hasLocal ? applyFilters(full, local) : full;
  return {
    items,
    page,
    lastPage: Math.max(1, Math.ceil(pins.length / NEARBY_PAGE_SIZE)),
    total: hasLocal ? items.length : pins.length,
    totalIsExact: !hasLocal,
  };
}

export async function fetchAgentPropertiesService(
  agentId: string,
  page = 1,
): Promise<Property[]> {
  if (USE_MOCK_API) {
    return mockDelay(mockProperties.filter(p => p.agentId === agentId));
  }
  // Agents known only from a listing card have no broker profile.
  if (isListingAgentId(agentId)) {
    return [];
  }
  const data = (await network.get(API_ENDPOINTS.broker(agentId), {
    params: { page },
  })) as { data?: ApiPropertyCard[] };
  return (data?.data ?? []).map(mapApiPropertyCard);
}

export async function fetchHomeService(): Promise<HomeFeed> {
  if (USE_MOCK_API) {
    return mockDelay({
      properties: mockProperties,
      projects: mockProjects,
      locations: mockLocations,
      types: [],
      guides: [],
    });
  }
  const data = (await network.get(API_ENDPOINTS.home)) as {
    properties?: ApiPropertyCard[];
    projects?: ApiProject[];
    locations?: ApiHomeLocation[];
    types?: { value: string; label: string; category: string }[];
    guides?: ApiGuide[];
  };
  return {
    properties: (data?.properties ?? []).map(mapApiPropertyCard),
    projects: (data?.projects ?? []).map(p => mapApiProject(p)),
    locations: (data?.locations ?? []).map(mapHomeLocation),
    types: data?.types ?? [],
    guides: (data?.guides ?? []).map(mapApiGuide),
  };
}

let searchOptionsCache: Promise<SearchOptions> | null = null;

/** Filter options (types, locations, sorts...). Cached for the session. */
export function fetchSearchOptionsService(): Promise<SearchOptions> {
  if (!searchOptionsCache) {
    searchOptionsCache = (
      network.get(API_ENDPOINTS.searchOptions) as Promise<ApiSearchOptions>
    )
      .then(mapApiSearchOptions)
      .catch(e => {
        searchOptionsCache = null;
        throw e;
      });
  }
  return searchOptionsCache;
}

/** Plain-language search: "2 bed apartment in Dubai Marina under 3M". */
export async function searchAssistService(
  prompt: string,
): Promise<SearchAssistResult> {
  const data = (await network.get(API_ENDPOINTS.searchAssist, {
    params: { prompt: prompt.trim() },
  })) as ApiPropertyList & { assist?: string | { message?: string } };
  const assist = data?.assist;
  return {
    filters: mapApiFilters(data?.filters),
    message: typeof assist === 'string' ? assist : assist?.message,
    results: (data?.data ?? []).map(mapApiPropertyCard),
    total: data?.meta?.total ?? 0,
  };
}

export async function fetchCuratedService(slug: string): Promise<{
  collection: CuratedCollection;
  properties: Paginated<Property>;
}> {
  const data = (await network.get(API_ENDPOINTS.searchCurated(slug))) as
    ApiPropertyList & { heading?: string; description?: string };
  const items = (data?.data ?? []).map(mapApiPropertyCard);
  return {
    collection: {
      slug,
      title: data?.heading ?? '',
      description: data?.description ?? '',
    },
    properties: {
      items,
      page: data?.meta?.current_page ?? 1,
      lastPage: data?.meta?.last_page ?? 1,
      total: data?.meta?.total ?? items.length,
    },
  };
}
