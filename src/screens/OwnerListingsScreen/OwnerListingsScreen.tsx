import { Building2, Plus } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  AppButton,
  AppText,
  EmptyState,
  ScreenLayout,
  SearchBar,
  appAlert,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { ListingAction, OwnerListing } from '../../types';
import { StatusTabs } from '../../components';
import { OwnerListingCard } from './components';
import { plural } from '../../utils';
import { useOwnerListings } from './hooks/useOwnerListings';
import { useRefreshOnFocus } from '../../hooks';
import { styles } from './styles';

type Props = RootStackScreenProps<'OwnerListings'>;

function Separator() {
  return <View style={styles.separator} />;
}

/** "My Properties" (/owner/listings) or the agent's "My Listings" (/agent/listings). */
export function OwnerListingsScreen({ navigation, route }: Props) {
  const { colors } = useAppTheme();
  const area = route.params?.area ?? 'owner';
  const agent = area === 'agent';
  const addLabel = agent ? 'Add listing' : 'Add property';
  const [status, setStatus] = useState(route.params?.status ?? '');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const list = useOwnerListings(status, search, area);
  const { busyId, runAction, remove } = list;
  const total = list.meta?.overallTotal ?? 0;
  useRefreshOnFocus(list.reload);

  const onQueryChange = useCallback((text: string) => {
    setQuery(text);
    if (!text.trim()) {
      setSearch('');
    }
  }, []);

  const addProperty = useCallback(
    () => navigation.navigate('PropertyForm', { area }),
    [area, navigation],
  );
  const onEdit = useCallback(
    (l: OwnerListing) =>
      navigation.navigate('PropertyForm', { listingId: l.id, area }),
    [area, navigation],
  );
  const onView = useCallback(
    (l: OwnerListing) =>
      l.slug && navigation.navigate('PropertyDetails', { propertyId: l.slug }),
    [navigation],
  );
  const onAction = useCallback(
    (l: OwnerListing, action: ListingAction) => runAction(l, action),
    [runAction],
  );
  const onDelete = useCallback(
    (l: OwnerListing) =>
      appAlert('Delete this property?', l.title, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => remove(l) },
      ]),
    [remove],
  );

  const renderItem = useCallback<ListRenderItem<OwnerListing>>(
    ({ item }) => (
      <OwnerListingCard
        listing={item}
        busy={busyId === item.id}
        onEdit={onEdit}
        onView={onView}
        onAction={onAction}
        onDelete={onDelete}
      />
    ),
    [busyId, onAction, onDelete, onEdit, onView],
  );

  const empty = list.loading ? (
    <ActivityIndicator color={colors.primary} style={styles.loader} />
  ) : list.error ? (
    <EmptyState
      title={agent ? "Couldn't load your listings" : "Couldn't load your properties"}
      message={list.error}
      actionLabel="Try again"
      onAction={list.refresh}
    />
  ) : (
    <EmptyState
      icon={Building2}
      title="No properties in this view"
      message="Add a property to send it for review and get it live."
      actionLabel={addLabel}
      onAction={addProperty}
    />
  );

  return (
    <ScreenLayout title={agent ? 'My Listings' : 'My Properties'}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <AppText variant="caption" muted style={styles.flex}>
            {plural(total, 'listing')} on your account.
          </AppText>
          <AppButton
            title={addLabel}
            icon={Plus}
            size="sm"
            fullWidth={false}
            onPress={addProperty}
          />
        </View>
        <SearchBar
          placeholder="Search by title or reference"
          value={query}
          onChangeText={onQueryChange}
          onSubmit={() => setSearch(query.trim())}
        />
      </View>
      <StatusTabs
        total={total}
        tabs={list.meta?.statusTabs ?? []}
        value={status}
        onChange={setStatus}
      />
      <FlatList
        data={list.items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={empty}
        onEndReached={list.loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          list.loadingMore ? (
            <ActivityIndicator color={colors.primary} style={styles.more} />
          ) : null
        }
        refreshControl={
          <RefreshControl
            refreshing={list.refreshing}
            onRefresh={list.refresh}
            tintColor={colors.primary}
          />
        }
      />
    </ScreenLayout>
  );
}
