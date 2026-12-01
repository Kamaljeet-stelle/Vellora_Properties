import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Clock,
  Eye,
  MessageSquare,
  Plus,
  ShieldCheck,
} from 'lucide-react-native';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import {
  AppButton,
  AppText,
  AttentionRow,
  CardEmpty,
  ChecklistList,
  DashboardCard,
  EmptyState,
  ScreenLayout,
  StatTile,
} from '../../components';
import { useAsyncData, useRefreshOnFocus } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchAgentDashboardService } from '../../services/agent.services';
import { useAppTheme } from '../../theme';
import { formatNumber } from '../../utils';
import { RecentLeadRow, SummaryCard } from './components';
import { dashboardIntro, verificationCopy } from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'AgentDashboard'>;

const VERIFICATION_ICONS = {
  verified: BadgeCheck,
  pending: Clock,
  unverified: ShieldCheck,
} as const;

/** Agent home (welvorra.com /agent/dashboard). */
export function AgentDashboardScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const { data, loading, refreshing, error, refresh } = useAsyncData(
    fetchAgentDashboardService,
    '',
    'Could not load your dashboard.',
  );
  useRefreshOnFocus(refresh);

  const addListing = useCallback(
    () => navigation.navigate('PropertyForm', { area: 'agent' }),
    [navigation],
  );
  const editListing = useCallback(
    (id: string) =>
      navigation.navigate('PropertyForm', { listingId: id, area: 'agent' }),
    [navigation],
  );
  const openLeads = useCallback(
    () => navigation.navigate('OwnerEnquiries', { area: 'agent' }),
    [navigation],
  );
  const openPerformance = useCallback(
    () => navigation.navigate('AgentPerformance'),
    [navigation],
  );
  const openProfile = useCallback(
    () => navigation.navigate('AgentAccountProfile'),
    [navigation],
  );

  if (!data) {
    return (
      <ScreenLayout title="Agent Dashboard">
        {loading ? (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        ) : (
          <EmptyState
            title="Couldn't load your dashboard"
            message={error ?? 'Please try again.'}
            actionLabel="Try again"
            onAction={refresh}
          />
        )}
      </ScreenLayout>
    );
  }

  const { stats, recentLeads, attention, verification, checklist } = data;
  const copy = verificationCopy(verification);
  const met = checklist.filter(c => c.done).length;

  return (
    <ScreenLayout title="Agent Dashboard">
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
        <View style={styles.intro}>
          <AppText variant="caption" muted style={styles.flex}>
            {dashboardIntro(verification.agency)}
          </AppText>
          <AppButton
            title="Add listing"
            icon={Plus}
            size="sm"
            fullWidth={false}
            onPress={addListing}
          />
        </View>

        <View style={styles.tiles}>
          <StatTile
            icon={Building2}
            value={stats.active}
            label="Live listings"
            hint={`${stats.pending} awaiting review`}
            onPress={() =>
              navigation.navigate('OwnerListings', {
                status: 'published',
                area: 'agent',
              })
            }
          />
          <StatTile
            icon={MessageSquare}
            value={stats.newLeads}
            label="New leads"
            hint={`${stats.leadsThisMonth} this month`}
            onPress={openLeads}
          />
          <StatTile
            icon={Eye}
            value={formatNumber(stats.views)}
            label="Listing views"
            hint="Across all your listings"
            onPress={openPerformance}
          />
        </View>

        <SummaryCard
          icon={VERIFICATION_ICONS[verification.status]}
          title={copy.title}
          text={copy.text}
          cta={copy.cta}
          onPress={openProfile}
          highlighted={verification.status !== 'pending'}
        />
        <SummaryCard
          icon={ClipboardCheck}
          title="Profile checklist"
          text={`${met} of ${checklist.length} requirements met.`}
          cta="View performance"
          onPress={openPerformance}
        />

        <DashboardCard title="Recent leads" onViewAll={openLeads}>
          {recentLeads.length ? (
            recentLeads.map(l => <RecentLeadRow key={l.id} lead={l} />)
          ) : (
            <CardEmpty icon={MessageSquare} text="No leads yet" />
          )}
        </DashboardCard>

        {attention.length ? (
          <DashboardCard title="Needs your attention">
            {attention.map(p => (
              <AttentionRow key={p.id} property={p} onFix={editListing} />
            ))}
          </DashboardCard>
        ) : null}

        {checklist.length ? (
          <DashboardCard title="Profile checklist">
            <ChecklistList items={checklist} />
          </DashboardCard>
        ) : null}
      </ScrollView>
    </ScreenLayout>
  );
}
