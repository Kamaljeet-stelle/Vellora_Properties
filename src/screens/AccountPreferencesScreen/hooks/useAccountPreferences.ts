import { useCallback, useEffect, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import { useAsyncData } from '../../../hooks';
import {
  fetchBuyerPreferencesService,
  fetchSavedSearchRowsService,
  saveBuyerPreferencesService,
  setAllAlertsFrequencyService,
} from '../../../services/buyer.services';

async function loadPreferences() {
  const [preferences, searchCount] = await Promise.all([
    fetchBuyerPreferencesService(),
    // The count only enables the "all alerts" form; don't block the page on it.
    fetchSavedSearchRowsService()
      .then(r => r.searches.length)
      .catch(() => 0),
  ]);
  return { preferences, searchCount };
}

/** Display preferences (currency, area unit) and the "all alerts" frequency. */
export function useAccountPreferences() {
  const { data, loading, refreshing, error, refresh } =
    useAsyncData(loadPreferences);
  const [currency, setCurrency] = useState('');
  const [areaUnit, setAreaUnit] = useState('');
  const [frequency, setFrequency] = useState('');
  const [saving, setSaving] = useState<'display' | 'alerts' | null>(null);

  useEffect(() => {
    if (data) {
      setCurrency(data.preferences.currency);
      setAreaUnit(data.preferences.areaUnit);
      setFrequency(f => f || (data.preferences.frequencies[0]?.value ?? 'daily'));
    }
  }, [data]);

  const savePreferences = useCallback(async () => {
    setSaving('display');
    try {
      await saveBuyerPreferencesService({ currency, areaUnit });
      showToast('Preferences saved.', { type: 'success' });
    } catch (e) {
      showApiError(e, 'Please try again.', 'Unable to save preferences');
    } finally {
      setSaving(null);
    }
  }, [areaUnit, currency]);

  const searchCount = data?.searchCount ?? 0;
  const updateAllAlerts = useCallback(async () => {
    if (!searchCount) {
      return;
    }
    setSaving('alerts');
    try {
      await setAllAlertsFrequencyService(frequency);
      showToast('Alert frequency updated for all saved searches.', {
        type: 'success',
      });
    } catch (e) {
      showApiError(e, 'Please try again.', 'Unable to update alerts');
    } finally {
      setSaving(null);
    }
  }, [frequency, searchCount]);

  return {
    options: data?.preferences,
    searchCount,
    loading: loading && !data,
    refreshing,
    error: data ? null : error,
    refresh,
    currency,
    setCurrency,
    areaUnit,
    setAreaUnit,
    frequency,
    setFrequency,
    saving,
    savePreferences,
    updateAllAlerts,
  };
}
