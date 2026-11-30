import { API_ENDPOINTS } from '../constants/apiConstants';
import type {
  Award,
  ContactMessage,
  ContentPage,
  FloorPlan,
  Guide,
  MarketTrends,
  Option,
  Paginated,
  PropertyPurpose,
  SellOptions,
  ValuationRequest,
} from '../types';
import { network } from './axiosConfig';
import {
  mapApiAward,
  mapApiFloorPlan,
  mapApiGuide,
  mapApiMarketTrends,
  mapApiPage,
  mapApiSellOptions,
  type ApiAward,
  type ApiFloorPlan,
  type ApiGuide,
  type ApiMarketTrends,
  type ApiPage,
  type ApiSellOptions,
} from './mappers/contentMapper';

type ApiMeta = { current_page: number; last_page: number; total: number };

function paginated<A, T>(
  data: { data?: A[]; meta?: ApiMeta } | undefined,
  map: (api: A) => T,
): Paginated<T> {
  const items = (data?.data ?? []).map(map);
  return {
    items,
    page: data?.meta?.current_page ?? 1,
    lastPage: data?.meta?.last_page ?? 1,
    total: data?.meta?.total ?? items.length,
  };
}

// Guides

export async function fetchGuidesService(
  query: { category?: string; q?: string; page?: number } = {},
): Promise<Paginated<Guide> & { categories: Option[] }> {
  const data = (await network.get(API_ENDPOINTS.guides, {
    params: query,
  })) as { data?: ApiGuide[]; meta?: ApiMeta; categories?: Option[] };
  return { ...paginated(data, mapApiGuide), categories: data?.categories ?? [] };
}

export async function fetchGuideService(
  slug: string,
): Promise<{ guide: Guide; related: Guide[] } | null> {
  const data = (await network.get(API_ENDPOINTS.guide(slug))) as {
    data?: ApiGuide;
    related?: ApiGuide[];
  };
  if (!data?.data) {
    return null;
  }
  return {
    guide: mapApiGuide(data.data),
    related: (data.related ?? []).map(mapApiGuide),
  };
}

// Awards, floor plans, market trends

export async function fetchAwardsService(
  year?: number,
): Promise<{ year: number; years: number[]; awards: Award[] }> {
  const data = (await network.get(API_ENDPOINTS.awards, {
    params: { year },
  })) as { year?: number; years?: number[]; data?: ApiAward[] };
  return {
    year: data?.year ?? year ?? new Date().getFullYear(),
    years: data?.years ?? [],
    awards: (data?.data ?? []).map(mapApiAward),
  };
}

export async function fetchFloorPlansService(
  query: { location?: string; type?: string; beds?: number; page?: number } = {},
): Promise<Paginated<FloorPlan>> {
  const data = (await network.get(API_ENDPOINTS.floorPlans, {
    params: query,
  })) as { data?: ApiFloorPlan[]; meta?: ApiMeta };
  return paginated(data, mapApiFloorPlan);
}

export async function fetchMarketTrendsService(
  query: {
    purpose?: PropertyPurpose;
    location?: string;
    type?: string;
    beds?: number;
  } = {},
): Promise<MarketTrends> {
  const data = (await network.get(API_ENDPOINTS.marketTrends, {
    params: query,
  })) as ApiMarketTrends;
  return mapApiMarketTrends(data);
}

// Pages & contact

/** CMS page, e.g. PAGE_SLUGS.terms. */
export async function fetchPageService(slug: string): Promise<ContentPage> {
  const data = (await network.get(API_ENDPOINTS.page(slug))) as {
    data: ApiPage;
  };
  return mapApiPage(data.data);
}

/** The Contact page copy (title + intro). */
export async function fetchContactInfoService(): Promise<ContentPage> {
  const data = (await network.get(API_ENDPOINTS.contact)) as { data: ApiPage };
  return mapApiPage(data.data);
}

export async function sendContactMessageService(
  input: ContactMessage,
): Promise<void> {
  await network.post(API_ENDPOINTS.contact, {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone?.trim() || undefined,
    message: input.message.trim(),
  });
}

// Sell / valuation

let sellOptionsCache: Promise<SellOptions> | null = null;

/** Goals, furnishing, property types and locations (with numeric ids). */
export function fetchSellOptionsService(): Promise<SellOptions> {
  if (!sellOptionsCache) {
    sellOptionsCache = (
      network.get(API_ENDPOINTS.sell) as Promise<ApiSellOptions>
    )
      .then(mapApiSellOptions)
      .catch(e => {
        sellOptionsCache = null;
        throw e;
      });
  }
  return sellOptionsCache;
}

export async function requestValuationService(
  input: ValuationRequest,
): Promise<void> {
  await network.post(API_ENDPOINTS.sell, {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    goal: input.goal,
    rent_frequency: input.goal === 'rent' ? input.rentFrequency : undefined,
    location_id: input.locationId,
    property_type_id: input.propertyTypeId,
    bedrooms: input.bedrooms,
    area_sqft: input.areaSqft,
    expected_price: input.expectedPrice,
    furnishing: input.furnishing,
    urgency: input.urgency,
    message: input.message?.trim() || undefined,
  });
}
