import { API_ENDPOINTS, BUYER_ROUTES } from '../constants/apiConstants';
import type {
  AccountEnquiry,
  AccountNotification,
  AccountSavedSearch,
  BuyerDashboard,
  BuyerPreferences,
  PageList,
} from '../types';
import type { Option } from '../types';
import { network } from './axiosConfig';
import {
  mapEnquiryRow,
  mapNotificationRow,
  mapPaginator,
  mapSearchRow,
  type ApiEnquiryRow,
  type ApiNotificationRow,
  type ApiPaginator,
  type ApiSearchRow,
} from './mappers/accountAreaMapper';
import {
  mapApiPropertyCard,
  type ApiPropertyCard,
} from './mappers/propertyMapper';
import { getPage } from './webRoutes';

/*
 * Buyer account area (welvorra.com /buyer/*), served by /api/mobile/*.
 * All of these need the signed-in session cookie.
 */

// Dashboard

/**
 * "Recommended for you" / "New for your searches" is only on the website's
 * dashboard page (not /api/mobile/dashboard). Best effort: [] on failure.
 */
async function fetchRecommended(): Promise<ApiPropertyCard[]> {
  try {
    const p = await getPage<{ recommended?: ApiPropertyCard[] }>(
      BUYER_ROUTES.dashboard,
    );
    return p.recommended ?? [];
  } catch {
    return [];
  }
}

export async function fetchBuyerDashboardService(): Promise<BuyerDashboard> {
  const [d, recommended] = await Promise.all([
    network.get(API_ENDPOINTS.dashboard) as Promise<{
      stats?: Partial<BuyerDashboard['stats']>;
      favourites?: ApiPropertyCard[];
      searches?: ApiSearchRow[];
      enquiries?: ApiEnquiryRow[];
      notifications?: ApiNotificationRow[];
    }>,
    fetchRecommended(),
  ]);
  const s = d?.stats ?? {};
  return {
    stats: {
      favourites: s.favourites ?? 0,
      searches: s.searches ?? 0,
      alerts: s.alerts ?? 0,
      enquiries: s.enquiries ?? 0,
      unread: s.unread ?? 0,
    },
    favourites: (d?.favourites ?? []).map(mapApiPropertyCard),
    searches: (d?.searches ?? []).map(mapSearchRow),
    enquiries: (d?.enquiries ?? []).map(mapEnquiryRow),
    notifications: (d?.notifications ?? []).map(mapNotificationRow),
    recommended: recommended.map(mapApiPropertyCard),
  };
}

// Saved searches (manage alerts)

export async function fetchSavedSearchRowsService(): Promise<{
  searches: AccountSavedSearch[];
  frequencies: Option[];
  limit: number;
}> {
  const d = (await network.get(API_ENDPOINTS.savedSearches)) as {
    data?: ApiSearchRow[];
    frequencies?: Option[];
    limit?: number;
  };
  return {
    searches: (d?.data ?? []).map(mapSearchRow),
    frequencies: d?.frequencies ?? [],
    limit: d?.limit ?? 25,
  };
}

export async function updateSavedSearchRowService(
  id: string,
  patch: { alertFrequency?: string; isActive?: boolean },
): Promise<void> {
  await network.put(API_ENDPOINTS.savedSearch(id), {
    alert_frequency: patch.alertFrequency,
    is_active: patch.isActive,
  });
}

export async function deleteSavedSearchRowService(id: string): Promise<void> {
  await network.delete(API_ENDPOINTS.savedSearch(id));
}

// Enquiries

export async function fetchBuyerEnquiriesService(
  page = 1,
): Promise<PageList<AccountEnquiry>> {
  const d = (await network.get(API_ENDPOINTS.enquiries, {
    params: { page },
  })) as ApiPaginator<ApiEnquiryRow>;
  return mapPaginator(d, mapEnquiryRow);
}

// Alerts (notifications)

export async function fetchAccountNotificationsService(
  filter: 'all' | 'unread' = 'all',
  page = 1,
): Promise<PageList<AccountNotification> & { unread: number }> {
  const d = (await network.get(API_ENDPOINTS.notifications, {
    params: { filter: filter === 'unread' ? 'unread' : undefined, page },
  })) as ApiPaginator<ApiNotificationRow> & { unread?: number };
  return { ...mapPaginator(d, mapNotificationRow), unread: d?.unread ?? 0 };
}

export async function readAccountNotificationService(id: string) {
  await network.post(API_ENDPOINTS.notificationRead(id));
}

export async function readAllAccountNotificationsService() {
  await network.post(API_ENDPOINTS.notificationsReadAll);
}

export async function deleteAccountNotificationService(id: string) {
  await network.delete(API_ENDPOINTS.notification(id));
}

// Preferences

type RatedCurrency = { value: string; label: string; rate?: string | null };

/** Website currencies carry "1 AED ≈ 0.2723 USD" rates; mobile ones don't. Best effort. */
async function fetchRatedCurrencies(): Promise<RatedCurrency[]> {
  try {
    const p = await getPage<{ currencies?: RatedCurrency[] }>(
      BUYER_ROUTES.preferences,
    );
    return p.currencies ?? [];
  } catch {
    return [];
  }
}

export async function fetchBuyerPreferencesService(): Promise<BuyerPreferences> {
  const [d, rated] = await Promise.all([
    network.get(API_ENDPOINTS.preferences) as Promise<{
      data?: { currency?: string; area_unit?: string };
      currencies?: Option[];
      area_units?: Option[];
      frequencies?: Option[];
    }>,
    fetchRatedCurrencies(),
  ]);
  const rates = new Map(rated.map(c => [c.value, c.rate]));
  // Same label as the website's select: "USD · 1 AED ≈ 0.2723 USD".
  const currencies = (d?.currencies ?? []).map(c => {
    const rate = rates.get(c.value);
    return rate ? { ...c, label: `${c.label} · ${rate}` } : c;
  });
  return {
    currency: d?.data?.currency ?? 'AED',
    areaUnit: d?.data?.area_unit ?? 'sqft',
    currencies,
    areaUnits: d?.area_units ?? [],
    frequencies: d?.frequencies ?? [],
  };
}

export async function saveBuyerPreferencesService(input: {
  currency: string;
  areaUnit: string;
}) {
  await network.put(API_ENDPOINTS.preferences, {
    currency: input.currency,
    area_unit: input.areaUnit,
  });
}

/** One alert frequency for every saved search. */
export async function setAllAlertsFrequencyService(frequency: string) {
  await network.put(API_ENDPOINTS.preferencesAlerts, {
    alert_frequency: frequency,
  });
}
