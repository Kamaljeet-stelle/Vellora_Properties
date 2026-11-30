import type {
  AlertFrequency,
  AppNotification,
  DisplayPreferences,
  SavedSearch,
} from '../../types';
import { mapApiFilters, type ApiFilters } from './contentMapper';

/*
 * Account endpoints need the welvorra-session cookie, so their response
 * bodies could not be sampled. These mappers accept the usual Laravel field
 * names and fall back safely; tighten them once a signed-in response is seen.
 */

export type ApiNotification = {
  id: string | number;
  title?: string | null;
  body?: string | null;
  message?: string | null;
  data?: { title?: string; body?: string; message?: string } | null;
  read?: boolean;
  read_at?: string | null;
  created_at?: string | null;
  date?: string | null;
};

export type ApiSavedSearch = {
  id: string | number;
  name: string;
  alert_frequency?: AlertFrequency | null;
  is_active?: boolean;
  filters?: ApiFilters | null;
  created_at?: string | null;
};

export type ApiPreferences = {
  currency?: string;
  area_unit?: string;
  locale?: string;
};

export function mapApiNotification(api: ApiNotification): AppNotification {
  return {
    id: String(api.id),
    title: api.title ?? api.data?.title ?? 'Notification',
    body: api.body ?? api.message ?? api.data?.body ?? api.data?.message ?? '',
    createdAt: api.created_at ?? api.date ?? '',
    read: api.read ?? !!api.read_at,
  };
}

export function mapApiSavedSearch(api: ApiSavedSearch): SavedSearch {
  return {
    id: String(api.id),
    label: api.name,
    filters: mapApiFilters(api.filters),
    createdAt: api.created_at ?? '',
    alertFrequency: api.alert_frequency ?? undefined,
    active: api.is_active ?? true,
  };
}

export function mapApiPreferences(api: ApiPreferences): DisplayPreferences {
  return {
    currency: api.currency ?? 'AED',
    areaUnit: api.area_unit ?? 'sqft',
    locale: api.locale ?? 'en',
  };
}
