import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppButton,
  AppText,
  EmptyState,
  PropertyCard,
  SectionHeader,
  appAlert,
  showApiError,
} from '../../components';
import { useRequireAuth, useSavedProperties } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { createSavedSearchService } from '../../services/account.services';
import { NEARBY_RADIUS_KM } from '../../services/property.services';
import { useAppDispatch } from '../../store/hooks';
import { addSavedSearch } from '../../store/slices/savedSlice';
import type { Property, PropertyFilters, SortOption } from '../../types';
import { useAppTheme } from '../../theme';
import { OptionSheet } from '../../components';
import { ListingsHeader, ResultsBar } from './components';
import {
  SORT_OPTIONS,
  SORT_SHORT_LABELS,
  buildSavedSearchLabel,
  getSearchLabel,
} from './data';
import { useCardContact } from './hooks/useCardContact';
import { useListingsData } from './hooks/useListingsData';
import { styles } from './styles';

type Props = RootStackScreenProps<'Listings'>;

const NO_FILTERS: PropertyFilters = {};

export function ListingsScreen({ navigation, route }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const filters = route.params?.filters ?? NO_FILTERS;
  const title = route.params?.title;
  const [sort, setSort] = useState<SortOption>('popular');
  const [sortOpen, setSortOpen] = useState(false);
  const { savedIds, toggle } = useSavedProperties();
  const { requireAuth } = useRequireAuth();
  const onContact = useCardContact();
  const { data, loading, refreshing, error, refresh, loadingMore, loadMore } =
    useListingsData(filters, sort);
  const resultCount = data
    ? data.totalIsExact === false
      ? data.items.length
      : data.total
    : 0;

  const isEmpty = !!data && data.items.length === 0;
  const listData = useMemo(
    () => (data ? (isEmpty ? data.suggestions : data.items) : []),
    [data, isEmpty],
  );

  const openProperty = useCallback(
    (propertyId: string) =>
      navigation.navigate('PropertyDetails', { propertyId }),
    [navigation],
  );
  const openFilters = () => navigation.navigate('Filters', { filters });
  // Keeps what the user searched for (text or "near me").
  const clearFilters = () =>
    navigation.setParams({
      filters: {
        ...(filters.query ? { query: filters.query } : {}),
        ...(filters.near ? { near: filters.near } : {}),
      },
    });
  const showAllProperties = () =>
    navigation.setParams({ filters: {}, title: undefined });
  const nearOnly = !!filters.near && Object.keys(filters).length <= 2;

  const onSaveSearch = () =>
    requireAuth(async () => {
      const label = buildSavedSearchLabel(filters, title);
      try {
        const saved = await createSavedSearchService({ label, filters });
        dispatch(
          addSavedSearch(
            saved ?? {
              id: `${Date.now()}`,
              label,
              filters,
              createdAt: new Date().toISOString(),
            },
          ),
        );
        appAlert(
          'Search saved',
          `We'll let you know about new matches for “${label}”.`,
        );
      } catch (e) {
        showApiError(e, 'Please try again.', 'Unable to save search');
      }
    });

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Property>) => (
      <PropertyCard
        property={item}
        variant={isEmpty ? 'compact' : 'full'}
        saved={savedIds.includes(item.id)}
        onPress={openProperty}
        onToggleSave={isEmpty ? undefined : toggle}
        onContact={isEmpty ? undefined : onContact}
      />
    ),
    [isEmpty, savedIds, openProperty, toggle, onContact],
  );

  const listHeader = (
    <View>
      <ResultsBar
        count={resultCount}
        sortLabel={SORT_SHORT_LABELS[sort]}
        onSortPress={() => setSortOpen(true)}
        onSaveSearch={onSaveSearch}
      />
      {isEmpty ? (
        <>
          {nearOnly ? (
            <EmptyState
              title="No properties near you"
              message={`We have no listings within ${NEARBY_RADIUS_KM} km of your location yet.`}
              actionLabel="Show all properties"
              onAction={showAllProperties}
            />
          ) : (
            <EmptyState
              title="No properties found"
              message="Nothing matches these filters yet. Try removing one or widening your price range."
              actionLabel="Clear all filters"
              onAction={clearFilters}
            />
          )}
          {listData.length ? (
            <SectionHeader
              title="You Might Also Like"
              style={styles.alsoLike}
            />
          ) : null}
        </>
      ) : null}
    </View>
  );

  const status = isEmpty ? null : (
    <View style={styles.status}>
      {loading ? (
        <ActivityIndicator color={colors.primary} />
      ) : error ? (
        <>
          <AppText muted center>
            {error}
          </AppText>
          <AppButton
            title="Try again"
            variant="outline"
            fullWidth={false}
            onPress={refresh}
            style={styles.retry}
          />
        </>
      ) : null}
    </View>
  );

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
    >
      <ListingsHeader
        filters={filters}
        searchLabel={getSearchLabel(filters, title)}
        onBack={navigation.goBack}
        onSearchPress={() =>
          navigation.navigate('MainTabs', { screen: 'Search' })
        }
        onOpenFilters={openFilters}
        onRightPress={() => navigation.navigate('MapView', { filters })}
      />
      <FlatList
        data={listData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={status}
        ListFooterComponent={
          loadingMore ? (
            <ActivityIndicator
              color={colors.primary}
              style={styles.footerLoader}
            />
          ) : null
        }
        onEndReached={isEmpty ? undefined : loadMore}
        onEndReachedThreshold={0.6}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
      />
      <OptionSheet
        visible={sortOpen}
        title="Sort by"
        options={SORT_OPTIONS}
        value={sort}
        onSelect={setSort}
        onClose={() => setSortOpen(false)}
      />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}
