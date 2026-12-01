import {
  BellRing,
  Heart,
  MessageSquare,
  Search,
  Sparkles,
} from 'lucide-react-native';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  AppButton,
  AppText,
  EmptyState,
  PropertyCard,
  ScreenLayout,
  StatTile,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { AccountSavedSearch, Property } from '../../types';
import {
  AlertSummaryRow,
  DashboardSection,
  EnquirySummaryRow,
  SearchSummaryRow,
} from './components';
import { filtersFromSearchUrl } from './data';
import { useBuyerDashboard } from './hooks/useBuyerDashboard';
import { styles } from './styles';

type Props = RootStackScreenProps<'BuyerDashboard'>;

const CARD_WIDTH = 260;

export function BuyerDashboardScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const { data, savedIds, toggleSave, ...state } = useBuyerDashboard();

  const go = {
    search: () => navigation.navigate('Listings'),
    saved: () =>
      navigation.navigate('MainTabs', {
        screen: 'Saved',
        params: { tab: 'properties' },
      }),
    searches: () => navigation.navigate('SavedSearchAlerts'),
    enquiries: () => navigation.navigate('BuyerEnquiries'),
    alerts: () => navigation.navigate('Notifications'),
  };

  const openProperty = useCallback(
    (propertyId: string) =>
      navigation.navigate('PropertyDetails', { propertyId }),
    [navigation],
  );
  const openSearch = useCallback(
    (search: AccountSavedSearch) =>
      navigation.navigate('Listings', {
        filters: filtersFromSearchUrl(search.url),
        title: search.name,
      }),
    [navigation],
  );

  const renderProperty = useCallback<ListRenderItem<Property>>(
    ({ item }) => (
      <PropertyCard
        property={item}
        variant="carousel"
        width={CARD_WIDTH}
        saved={savedIds.includes(item.id)}
        onPress={openProperty}
        onToggleSave={toggleSave}
      />
    ),
    [openProperty, savedIds, toggleSave],
  );

  if (!data) {
    return (
      <ScreenLayout title="Buyer Dashboard">
        {state.error ? (
          <EmptyState
            title="Unable to load your dashboard"
            message={state.error}
            actionLabel="Try again"
            onAction={state.refresh}
          />
        ) : (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        )}
      </ScreenLayout>
    );
  }

  const { stats, favourites, searches, notifications, enquiries, recommended } =
    data;

  return (
    <ScreenLayout title="Buyer Dashboard">
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={state.refreshing}
            onRefresh={state.refresh}
            tintColor={colors.primary}
          />
        }
      >
        <View style={styles.intro}>
          <AppText variant="caption" muted>
            Your shortlist, saved searches, alerts and enquiries in one place.
          </AppText>
          <AppButton
            title="Search properties"
            icon={Search}
            size="sm"
            fullWidth={false}
            onPress={go.search}
          />
        </View>

        <View style={styles.stats}>
          <StatTile
            icon={Heart}
            value={stats.favourites}
            label="Saved properties"
            onPress={go.saved}
          />
          <StatTile
            icon={Search}
            value={stats.searches}
            label="Saved searches"
            hint={`${stats.alerts} with alerts on`}
            onPress={go.searches}
          />
          <StatTile
            icon={MessageSquare}
            value={stats.enquiries}
            label="Enquiries sent"
            onPress={go.enquiries}
          />
          <StatTile
            icon={BellRing}
            value={stats.unread}
            label="Unread alerts"
            onPress={go.alerts}
          />
        </View>

        <DashboardSection
          icon={Heart}
          title="Recently saved"
          actionLabel={favourites.length ? 'View all' : undefined}
          onAction={go.saved}
          empty={
            favourites.length
              ? undefined
              : {
                  title: 'No saved properties yet',
                  message: 'Tap the heart on any listing to shortlist it here.',
                }
          }
        >
          <FlatList
            horizontal
            data={favourites}
            keyExtractor={item => item.id}
            renderItem={renderProperty}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carousel}
          />
        </DashboardSection>

        <DashboardSection
          icon={Search}
          title="Saved searches"
          actionLabel="Manage"
          onAction={go.searches}
          empty={
            searches.length
              ? undefined
              : {
                  title: 'No saved searches',
                  message:
                    'Run a search and press Save search to get new-property alerts.',
                }
          }
        >
          <View style={styles.rows}>
            {searches.map(search => (
              <SearchSummaryRow
                key={search.id}
                search={search}
                onOpen={openSearch}
              />
            ))}
          </View>
        </DashboardSection>

        <DashboardSection
          icon={BellRing}
          title="Latest alerts"
          actionLabel="View all"
          onAction={go.alerts}
          empty={
            notifications.length
              ? undefined
              : {
                  title: "You're all caught up",
                  message:
                    'New matches for your saved searches will show up here.',
                }
          }
        >
          <View style={styles.rows}>
            {notifications.map(n => (
              <AlertSummaryRow
                key={n.id}
                notification={n}
                onPress={go.alerts}
              />
            ))}
          </View>
        </DashboardSection>

        <DashboardSection
          icon={MessageSquare}
          title="Recent enquiries"
          actionLabel={enquiries.length ? 'View all' : undefined}
          onAction={go.enquiries}
          empty={
            enquiries.length
              ? undefined
              : {
                  message:
                    'Enquiries you send to agents while signed in are tracked here.',
                }
          }
        >
          <View style={styles.rows}>
            {enquiries.map(e => (
              <EnquirySummaryRow
                key={e.id}
                enquiry={e}
                onPress={go.enquiries}
              />
            ))}
          </View>
        </DashboardSection>

        {recommended.length ? (
          <DashboardSection
            icon={Sparkles}
            title={
              searches.length ? 'New for your searches' : 'Recommended for you'
            }
          >
            <FlatList
              horizontal
              data={recommended}
              keyExtractor={item => item.id}
              renderItem={renderProperty}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carousel}
            />
          </DashboardSection>
        ) : null}
      </ScrollView>
    </ScreenLayout>
  );
}
