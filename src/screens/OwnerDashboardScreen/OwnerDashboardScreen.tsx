import {
  Building2,
  Eye,
  Handshake,
  MessageSquare,
  Plus,
  Sparkles,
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
  DashboardCard,
  EmptyState,
  PropertySummaryRow,
  RecentEnquiryRow,
  ScreenLayout,
  StatTile,
} from '../../components';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchOwnerDashboardService } from '../../services/owner.services';
import { useAppTheme } from '../../theme';
import { formatNumber } from '../../utils';
import { useRefreshOnFocus } from '../../hooks';
import { PromoCard } from './components';
import { styles } from './styles';

type Props = RootStackScreenProps<'OwnerDashboard'>;

/** Owner home (welvorra.com /owner/dashboard). */
export function OwnerDashboardScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const { data, loading, refreshing, error, refresh } = useAsyncData(
    fetchOwnerDashboardService,
    '',
    'Could not load your dashboard.',
  );
  useRefreshOnFocus(refresh);

  const addProperty = useCallback(
    () => navigation.navigate('PropertyForm'),
    [navigation],
  );
  const editProperty = useCallback(
    (id: string) => navigation.navigate('PropertyForm', { listingId: id }),
    [navigation],
  );
  const openListings = useCallback(
    () => navigation.navigate('OwnerListings'),
    [navigation],
  );
  const openEnquiries = useCallback(
    () => navigation.navigate('OwnerEnquiries'),
    [navigation],
  );
  const openAgentRequests = useCallback(
    () => navigation.navigate('AgentRequests'),
    [navigation],
  );

  if (!data) {
    return (
      <ScreenLayout title="Owner Dashboard">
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

  const { stats, properties, attention, recentEnquiries } = data;

  return (
    <ScreenLayout title="Owner Dashboard">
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
            List your properties, track views and manage buyer enquiries.
          </AppText>
          <AppButton
            title="List a property"
            icon={Plus}
            size="sm"
            fullWidth={false}
            onPress={addProperty}
          />
        </View>

        <View style={styles.tiles}>
          <StatTile
            icon={Building2}
            value={stats.active}
            label="Live listings"
            hint={`${stats.pending} awaiting review`}
            onPress={() =>
              navigation.navigate('OwnerListings', { status: 'published' })
            }
          />
          <StatTile
            icon={Eye}
            value={formatNumber(stats.views)}
            label="Listing views"
            hint={`Across ${stats.total} properties`}
            onPress={openListings}
          />
          <StatTile
            icon={MessageSquare}
            value={stats.enquiries}
            label="Enquiries"
            hint={`${stats.newEnquiries} new`}
            onPress={openEnquiries}
          />
          <StatTile
            icon={Handshake}
            value={stats.agentRequests}
            label="Agent requests"
            hint="Open requests"
            onPress={openAgentRequests}
          />
        </View>

        <PromoCard
          icon={Handshake}
          title="Sell faster with an agent"
          text="Pick a verified agent or let our team match you with someone who knows your area."
          cta="Find my agent"
          onPress={openAgentRequests}
        />
        <PromoCard
          icon={Sparkles}
          title="Explore new projects"
          text="Off-plan launches, handover dates and payment plans."
          cta="View projects"
          onPress={() => navigation.navigate('NewProjects')}
        />

        <DashboardCard title="My properties" onViewAll={openListings}>
          {properties.length ? (
            properties.map(p => (
              <PropertySummaryRow key={p.id} property={p} onEdit={editProperty} />
            ))
          ) : (
            <CardEmpty
              icon={Building2}
              text="You haven't listed a property yet"
              actionLabel="List a property"
              onAction={addProperty}
            />
          )}
        </DashboardCard>

        {attention.length ? (
          <DashboardCard title="Needs your attention">
            {attention.map(p => (
              <AttentionRow key={p.id} property={p} onFix={editProperty} />
            ))}
          </DashboardCard>
        ) : null}

        <DashboardCard title="Recent enquiries" onViewAll={openEnquiries}>
          {recentEnquiries.length ? (
            recentEnquiries.map(e => <RecentEnquiryRow key={e.id} enquiry={e} />)
          ) : (
            <CardEmpty icon={MessageSquare} text="No enquiries yet" />
          )}
        </DashboardCard>
      </ScrollView>
    </ScreenLayout>
  );
}
