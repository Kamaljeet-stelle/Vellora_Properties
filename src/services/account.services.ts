import { API_ENDPOINTS, USE_MOCK_AUTH } from '../constants/apiConstants';
import type {
  AlertFrequency,
  AppNotification,
  AuthUser,
  DisplayPreferences,
  Paginated,
  Property,
  PropertyFilters,
  PropertyPurpose,
  SavedSearch,
} from '../types';
import { isSessionActive, network } from './axiosConfig';
import {
  mapApiNotification,
  mapApiPreferences,
  mapApiSavedSearch,
  type ApiNotification,
  type ApiPreferences,
  type ApiSavedSearch,
} from './mappers/accountMapper';
import {
  mapApiPropertyCard,
  type ApiPropertyCard,
} from './mappers/propertyMapper';
import { mapApiUser, type ApiUser } from './mappers/userMapper';
import { mockDelay, mockNotifications } from './mock';
import { toApiFilterParams } from './property.services';

/*
 * Account endpoints need the `welvorra-session` cookie set by POST /login.
 * Signed out (or with USE_MOCK_AUTH) every service here returns local data,
 * so screens behave the same either way. Callers keep their own local state
 * as the source of truth and only sync when `hasServerSession()` is true.
 */

/** true when signed in for real (cookie session), so account calls can run. */
export function hasServerSession(): boolean {
  return !USE_MOCK_AUTH && isSessionActive();
}

type ApiMeta = { current_page: number; last_page: number; total: number };

function paginated<A, T>(
  data: { data?: A[]; meta?: ApiMeta } | A[] | undefined,
  map: (api: A) => T,
): Paginated<T> {
  const list = Array.isArray(data) ? data : data?.data ?? [];
  const meta = Array.isArray(data) ? undefined : data?.meta;
  const items = list.map(map);
  return {
    items,
    page: meta?.current_page ?? 1,
    lastPage: meta?.last_page ?? 1,
    total: meta?.total ?? items.length,
  };
}

function unwrap<T>(data: { data?: T } | T): T {
  return data && typeof data === 'object' && 'data' in data
    ? (data as { data: T }).data
    : (data as T);
}

// Profile & dashboard

export async function fetchMeService(): Promise<AuthUser | null> {
  if (!hasServerSession()) {
    return null;
  }
  let data: unknown;
  try {
    data = await network.get(API_ENDPOINTS.me);
  } catch (e) {
    // GET /me answers 403 until the email is verified; /dashboard does not
    // and carries the same user object (with role and email_verified).
    if ((e as { status?: number })?.status !== 403) {
      throw e;
    }
    const dash = (await network.get(API_ENDPOINTS.dashboard)) as {
      user?: ApiUser;
    };
    return dash?.user?.id != null ? mapApiUser(dash.user) : null;
  }
  // A wrong base URL answers with the website's HTML page, not JSON.
  if (!data || typeof data !== 'object') {
    throw new Error('Unexpected response from the profile API.');
  }
  const body = data as { data?: ApiUser; user?: ApiUser } | ApiUser;
  const user =
    'user' in body && body.user ? body.user : unwrap<ApiUser>(body as ApiUser);
  return user?.id != null ? mapApiUser(user) : null;
}

/** Raw GET /api/mobile/dashboard. Use fetchBuyerDashboardService (buyer.services) for screens. */
export async function fetchDashboardService(): Promise<Record<
  string,
  unknown
> | null> {
  if (!hasServerSession()) {
    return null;
  }
  return unwrap(
    (await network.get(API_ENDPOINTS.dashboard)) as Record<string, unknown>,
  );
}

export type SentEnquiry = {
  id: string;
  propertyId?: string;
  title: string;
  message: string;
  createdAt: string;
};

type ApiEnquiry = {
  id: string | number;
  message?: string | null;
  created_at?: string | null;
  date?: string | null;
  property?: { slug?: string; title?: string; href?: string } | null;
  title?: string | null;
};

export async function fetchEnquiriesService(
  page = 1,
): Promise<Paginated<SentEnquiry>> {
  if (!hasServerSession()) {
    return { items: [], page: 1, lastPage: 1, total: 0 };
  }
  const data = (await network.get(API_ENDPOINTS.enquiries, {
    params: { page },
  })) as { data?: ApiEnquiry[]; meta?: ApiMeta };
  return paginated(data, e => ({
    id: String(e.id),
    propertyId: e.property?.slug,
    title: e.property?.title ?? e.title ?? 'Enquiry',
    message: e.message ?? '',
    createdAt: e.created_at ?? e.date ?? '',
  }));
}

// Favourites

export async function fetchFavouritesService(
  purpose?: PropertyPurpose,
  page = 1,
): Promise<Paginated<Property>> {
  if (!hasServerSession()) {
    return { items: [], page: 1, lastPage: 1, total: 0 };
  }
  const data = (await network.get(API_ENDPOINTS.favourites, {
    params: { purpose, page },
  })) as { data?: ApiPropertyCard[]; meta?: ApiMeta };
  return paginated(data, mapApiPropertyCard);
}

/** Saves or removes (the endpoint toggles). Resolves to the new state when the API says. */
export async function toggleFavouriteService(
  propertyId: string,
): Promise<boolean | undefined> {
  if (!hasServerSession()) {
    return undefined;
  }
  const data = (await network.post(API_ENDPOINTS.favourite(propertyId))) as {
    saved?: boolean;
    favourited?: boolean;
  } | null;
  return data?.saved ?? data?.favourited;
}

// Notifications

export async function fetchNotificationsService(): Promise<AppNotification[]> {
  if (!hasServerSession()) {
    return mockDelay(mockNotifications);
  }
  return (await fetchNotificationPageService()).items;
}

export async function fetchNotificationPageService(
  filter?: 'unread' | 'all',
  page = 1,
): Promise<Paginated<AppNotification>> {
  if (!hasServerSession()) {
    const items = await mockDelay(mockNotifications);
    return { items, page: 1, lastPage: 1, total: items.length };
  }
  const data = (await network.get(API_ENDPOINTS.notifications, {
    params: { filter, page },
  })) as { data?: ApiNotification[]; meta?: ApiMeta };
  return paginated(data, mapApiNotification);
}

export async function markNotificationReadService(id: string): Promise<void> {
  if (hasServerSession()) {
    await network.post(API_ENDPOINTS.notificationRead(id));
  }
}

export async function markAllNotificationsReadService(): Promise<void> {
  if (hasServerSession()) {
    await network.post(API_ENDPOINTS.notificationsReadAll);
  }
}

export async function deleteNotificationService(id: string): Promise<void> {
  if (hasServerSession()) {
    await network.delete(API_ENDPOINTS.notification(id));
  }
}

// Preferences

const DEFAULT_PREFERENCES: DisplayPreferences = {
  currency: 'AED',
  areaUnit: 'sqft',
  locale: 'en',
};

export async function fetchPreferencesService(): Promise<DisplayPreferences> {
  if (!hasServerSession()) {
    return DEFAULT_PREFERENCES;
  }
  const data = (await network.get(API_ENDPOINTS.preferences)) as
    | { data?: ApiPreferences }
    | ApiPreferences;
  return mapApiPreferences(unwrap<ApiPreferences>(data as ApiPreferences));
}

export async function updatePreferencesService(
  prefs: Partial<DisplayPreferences>,
): Promise<void> {
  if (hasServerSession()) {
    await network.put(API_ENDPOINTS.preferences, {
      currency: prefs.currency,
      area_unit: prefs.areaUnit,
      locale: prefs.locale,
    });
  }
}

/** Applies one alert frequency to every saved search. */
export async function setAlertFrequencyService(
  frequency: AlertFrequency,
): Promise<void> {
  if (hasServerSession()) {
    await network.put(API_ENDPOINTS.preferencesAlerts, {
      alert_frequency: frequency,
    });
  }
}

// Saved searches

export async function fetchSavedSearchesService(): Promise<SavedSearch[]> {
  if (!hasServerSession()) {
    return [];
  }
  const data = (await network.get(API_ENDPOINTS.savedSearches)) as
    | { data?: ApiSavedSearch[] }
    | ApiSavedSearch[];
  return paginated(data, mapApiSavedSearch).items;
}

/** Returns the server's saved search, or null while auth is mocked. */
export async function createSavedSearchService(input: {
  label: string;
  filters: PropertyFilters;
  alertFrequency?: AlertFrequency;
}): Promise<SavedSearch | null> {
  if (!hasServerSession()) {
    return null;
  }
  const data = (await network.post(API_ENDPOINTS.savedSearches, {
    name: input.label,
    alert_frequency: input.alertFrequency ?? 'daily',
    filters: toApiFilterParams(input.filters),
  })) as { data?: ApiSavedSearch } | ApiSavedSearch;
  return mapApiSavedSearch(unwrap<ApiSavedSearch>(data as ApiSavedSearch));
}

export async function updateSavedSearchService(
  id: string,
  patch: { label?: string; alertFrequency?: AlertFrequency; active?: boolean },
): Promise<void> {
  if (hasServerSession()) {
    await network.put(API_ENDPOINTS.savedSearch(id), {
      name: patch.label,
      alert_frequency: patch.alertFrequency,
      is_active: patch.active,
    });
  }
}

export async function deleteSavedSearchService(id: string): Promise<void> {
  if (hasServerSession()) {
    await network.delete(API_ENDPOINTS.savedSearch(id));
  }
}
