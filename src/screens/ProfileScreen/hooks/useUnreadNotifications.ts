import { useMemo } from 'react';
import { useAsyncData } from '../../../hooks';
import { fetchNotificationsService } from '../../../services/listing.services';
import { useAppSelector } from '../../../store/hooks';

export function useUnreadNotifications(enabled: boolean) {
  const readIds = useAppSelector(state => state.app.readNotificationIds);
  const { data } = useAsyncData(fetchNotificationsService);
  return useMemo(() => {
    if (!enabled) {
      return 0;
    }
    const read = new Set(readIds);
    return (data ?? []).filter(n => !n.read && !read.has(n.id)).length;
  }, [data, enabled, readIds]);
}
