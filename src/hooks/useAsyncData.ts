import { useCallback, useEffect, useRef, useState } from 'react';
import { getApiErrorMessage } from '../services/apiError';

/**
 * Loads data from a service. `loading` is only true for the first load,
 * `refreshing` for pull-to-refresh, so visible data is never replaced by a spinner.
 * Changing `reloadKey` (e.g. a serialized filter) triggers a fresh load.
 */
export function useAsyncData<T>(
  loader: () => Promise<T>,
  reloadKey = '',
  fallbackError = 'Something went wrong. Please try again.',
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  const run = useCallback(
    async (isRefresh: boolean) => {
      if (isRefresh) {
        setRefreshing(true);
      }
      setError(null);
      try {
        setData(await loaderRef.current());
      } catch (e) {
        setError(getApiErrorMessage(e, fallbackError));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [fallbackError],
  );

  useEffect(() => {
    setLoading(true);
    run(false);
  }, [run, reloadKey]);

  const refresh = useCallback(() => run(true), [run]);

  return { data, setData, loading, refreshing, error, refresh };
}
