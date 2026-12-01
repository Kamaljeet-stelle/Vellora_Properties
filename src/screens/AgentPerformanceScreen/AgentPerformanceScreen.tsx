import { CircleCheck, Eye, MessageSquare, Reply } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import {
  AppText,
  ChecklistList,
  Chip,
  DashboardCard,
  EmptyState,
  ScreenLayout,
  StatTile,
} from '../../components';
import { useAsyncData, useRefreshOnFocus } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchAgentPerformanceService } from '../../services/agent.services';
import { useAppTheme } from '../../theme';
import { BarList, TopListingRow } from './components';
import { buildKpis } from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'AgentPerformance'>;

/** Agent performance (welvorra.com /agent/performance?period=…). */
export function AgentPerformanceScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  // '' = the server's default period (30d).
  const [period, setPeriod] = useState('');
  const loader = useCallback(
    () => fetchAgentPerformanceService(period || undefined),
    [period],
  );
  const { data, loading, refreshing, error, refresh } = useAsyncData(
    loader,
    period,
    'Could not load your performance.',
  );
  useRefreshOnFocus(refresh);

  const kpis = useMemo(() => (data ? buildKpis(data.kpis) : null), [data]);
  const openListing = useCallback(
    (slug: string) => navigation.navigate('PropertyDetails', { propertyId: slug }),
    [navigation],
  );

  if (!data || !kpis) {
    return (
      <ScreenLayout title="Performance">
        {loading ? (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        ) : (
          <EmptyState
            title="Couldn't load your performance"
            message={error ?? 'Please try again.'}
            actionLabel="Try again"
            onAction={refresh}
          />
        )}
      </ScreenLayout>
    );
  }

  const selected = period || data.period;

  return (
    <ScreenLayout title="Performance">
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
      >
        <AppText variant="caption" muted>
          Leads, views, and listing progress.
        </AppText>

        <View style={styles.periods}>
          {data.periods.map(p => (
            <Chip
              key={p.value}
              label={p.label}
              selected={p.value === selected}
              onPress={() => setPeriod(p.value)}
            />
          ))}
          {loading ? <ActivityIndicator color={colors.primary} /> : null}
        </View>

        <View style={styles.tiles}>
          <StatTile
            icon={MessageSquare}
            value={kpis.leads.value}
            label="Leads"
            hint={kpis.leads.hint}
          />
          <StatTile
            icon={Reply}
            value={kpis.responseRate.value}
            label="Response rate"
            hint={kpis.responseRate.hint}
          />
          <StatTile
            icon={CircleCheck}
            value={kpis.closed.value}
            label="Closed"
            hint={kpis.closed.hint}
          />
          <StatTile
            icon={Eye}
            value={kpis.views.value}
            label="Listing views"
            hint={kpis.views.hint}
          />
        </View>

        <DashboardCard title="Leads by month">
          <BarList rows={data.trend} />
        </DashboardCard>
        <DashboardCard title="By source">
          <BarList rows={data.bySource} />
        </DashboardCard>
        <DashboardCard title="By status">
          <BarList rows={data.byStatus} />
        </DashboardCard>
        <DashboardCard title="Listings">
          <BarList rows={data.listingsByStatus} />
        </DashboardCard>

        <DashboardCard title="Top listings">
          {data.topListings.length ? (
            data.topListings.map(l => (
              <TopListingRow key={l.id} listing={l} onOpen={openListing} />
            ))
          ) : (
            <AppText variant="caption" muted style={styles.empty}>
              No listings yet.
            </AppText>
          )}
        </DashboardCard>

        {data.checklist.length ? (
          <DashboardCard title="Profile checklist">
            <ChecklistList items={data.checklist} />
          </DashboardCard>
        ) : null}
      </ScrollView>
    </ScreenLayout>
  );
}
