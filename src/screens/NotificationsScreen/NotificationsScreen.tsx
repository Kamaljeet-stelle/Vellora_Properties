import { BellRing } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  AppText,
  EmptyState,
  ScreenLayout,
  SegmentedControl,
} from '../../components';
import { useAppTheme } from '../../theme';
import type { AccountNotification } from '../../types';
import { NotificationRow } from './components';
import { filterOptions, unreadSubtitle } from './data';
import { useAccountAlerts, type AlertFilter } from './hooks/useAccountAlerts';
import { styles } from './styles';

/** "Alerts" page (welvorra.com /buyer/notifications); owners share the API. */
export function NotificationsScreen() {
  const { colors } = useAppTheme();
  const [filter, setFilter] = useState<AlertFilter>('all');
  const alerts = useAccountAlerts(filter);
  const { markRead, remove } = alerts;

  const renderItem = useCallback<ListRenderItem<AccountNotification>>(
    ({ item }) => (
      <NotificationRow notification={item} onPress={markRead} onDelete={remove} />
    ),
    [markRead, remove],
  );

  return (
    <ScreenLayout
      title="Alerts"
      headerRight={
        alerts.unread > 0 ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={10}
            onPress={alerts.markAllRead}
          >
            <AppText variant="label" color={colors.primary}>
              Mark all as read
            </AppText>
          </Pressable>
        ) : null
      }
    >
      <View style={styles.top}>
        <AppText variant="caption" muted>
          {unreadSubtitle(alerts.unread)}
        </AppText>
        <SegmentedControl
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />
      </View>
      <FlatList
        data={alerts.items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        onEndReached={alerts.loadMore}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            refreshing={alerts.refreshing}
            onRefresh={alerts.refresh}
            tintColor={colors.primary}
          />
        }
        ListFooterComponent={
          alerts.loadingMore ? (
            <ActivityIndicator
              color={colors.primary}
              style={styles.footerLoader}
            />
          ) : null
        }
        ListEmptyComponent={
          alerts.loading ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : alerts.error ? (
            <EmptyState
              title="Unable to load alerts"
              message={alerts.error}
              actionLabel="Try again"
              onAction={alerts.refresh}
            />
          ) : (
            <EmptyState
              icon={BellRing}
              title={filter === 'unread' ? 'No unread alerts' : 'No alerts yet'}
              message="New matches for your saved searches will show up here."
            />
          )
        }
      />
    </ScreenLayout>
  );
}
