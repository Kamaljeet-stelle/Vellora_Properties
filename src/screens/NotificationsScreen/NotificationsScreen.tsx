import { BellOff } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  type ListRenderItem,
} from 'react-native';
import { AppText, EmptyState, ScreenLayout } from '../../components';
import { useAsyncData } from '../../hooks';
import {
  fetchNotificationsService,
  markAllNotificationsReadService,
  markNotificationReadService,
} from '../../services/account.services';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { markNotificationsRead } from '../../store/slices/appSlice';
import { useAppTheme } from '../../theme';
import type { AppNotification } from '../../types';
import { NotificationRow } from './components';
import { styles } from './styles';

export function NotificationsScreen() {
  const { colors } = useAppTheme();
  const dispatch = useAppDispatch();
  const readIds = useAppSelector(state => state.app.readNotificationIds);
  const { data, loading, refreshing, refresh, error } = useAsyncData(
    fetchNotificationsService,
  );
  const items = useMemo(() => data ?? [], [data]);
  const readSet = useMemo(() => new Set(readIds), [readIds]);
  const hasUnread = items.some(n => !n.read && !readSet.has(n.id));

  // Read state is local first; the server sync is best-effort.
  const markRead = useCallback(
    (id: string) => {
      dispatch(markNotificationsRead([id]));
      markNotificationReadService(id).catch(warnSyncFailed);
    },
    [dispatch],
  );
  const markAllRead = () => {
    dispatch(markNotificationsRead(items.map(n => n.id)));
    markAllNotificationsReadService().catch(warnSyncFailed);
  };

  const renderItem = useCallback<ListRenderItem<AppNotification>>(
    ({ item }) => (
      <NotificationRow
        notification={item}
        unread={!item.read && !readSet.has(item.id)}
        onPress={markRead}
      />
    ),
    [markRead, readSet],
  );

  return (
    <ScreenLayout
      title="Notifications"
      headerRight={
        hasUnread ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={10}
            onPress={markAllRead}
          >
            <AppText variant="label" color={colors.primary}>
              Mark All Read
            </AppText>
          </Pressable>
        ) : null
      }
    >
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : (
            <EmptyState
              icon={BellOff}
              title={
                error ? 'Unable to load notifications' : 'No notifications yet'
              }
              message={
                error ??
                'Updates about your listings and searches will appear here.'
              }
              actionLabel={error ? 'Try again' : undefined}
              onAction={error ? refresh : undefined}
            />
          )
        }
      />
    </ScreenLayout>
  );
}

function warnSyncFailed(error: unknown) {
  console.warn('Notification read state not synced', error);
}
