import { useAsyncData, useSavedProperties } from '../../../hooks';
import { fetchBuyerDashboardService } from '../../../services/buyer.services';

/** Buyer dashboard payload plus the heart toggle for "Recently saved". */
export function useBuyerDashboard() {
  const { data, loading, refreshing, error, refresh } = useAsyncData(
    fetchBuyerDashboardService,
  );
  const { savedIds, toggle } = useSavedProperties();
  return {
    data,
    loading: loading && !data,
    refreshing,
    error: data ? null : error,
    refresh,
    savedIds,
    toggleSave: toggle,
  };
}
