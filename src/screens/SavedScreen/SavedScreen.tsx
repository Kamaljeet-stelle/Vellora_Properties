import { FolderHeart, Heart, Trash2 } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  AppButton,
  EmptyState,
  PropertyCard,
  ScreenLayout,
  SegmentedControl,
  appAlert,
} from '../../components';
import type { TabScreenProps } from '../../navigation/types';
import type { SavedSearch } from '../../store/slices/savedSlice';
import { useAppTheme } from '../../theme';
import type { Property } from '../../types';
import { SavedSearchRow } from './components';
import { tabOptions, type SavedTab } from './data';
import { useSavedData } from './hooks/useSavedData';
import { styles } from './styles';

type Props = TabScreenProps<'Saved'>;

function Separator() {
  return <View style={styles.separator} />;
}

export function SavedScreen({ navigation, route }: Props) {
  const { colors } = useAppTheme();
  const saved = useSavedData();
  const { toggle, contact, removeSearch } = saved;
  const requestedTab = route.params?.tab;
  const [tab, setTab] = useState<SavedTab>(requestedTab ?? 'properties');

  useEffect(() => {
    if (requestedTab) {
      setTab(requestedTab);
    }
  }, [requestedTab]);

  const isProperties = tab === 'properties';
  const activeCount = isProperties
    ? saved.savedIds.length
    : saved.searches.length;
  const startSearching = useCallback(
    () => navigation.navigate('Search'),
    [navigation],
  );

  const confirmClear = () => {
    appAlert(
      isProperties ? 'Clear saved properties?' : 'Clear saved searches?',
      'This removes everything in this list.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: isProperties ? saved.clearProperties : saved.clearSearches,
        },
      ],
    );
  };

  const openProperty = useCallback(
    (propertyId: string) =>
      navigation.navigate('PropertyDetails', { propertyId }),
    [navigation],
  );

  const openSearch = useCallback(
    (search: SavedSearch) =>
      navigation.navigate('Listings', {
        filters: search.filters,
        title: search.label,
      }),
    [navigation],
  );

  const renderProperty = useCallback<ListRenderItem<Property>>(
    ({ item }) => (
      <PropertyCard
        property={item}
        variant="full"
        saved
        onPress={openProperty}
        onToggleSave={toggle}
        onContact={contact}
      />
    ),
    [contact, openProperty, toggle],
  );

  const renderSearch = useCallback<ListRenderItem<SavedSearch>>(
    ({ item }) => (
      <SavedSearchRow
        search={item}
        onPress={openSearch}
        onRemove={removeSearch}
      />
    ),
    [openSearch, removeSearch],
  );

  return (
    <ScreenLayout
      title="Saved"
      leading="none"
      headerRight={
        activeCount > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear list"
            hitSlop={12}
            onPress={confirmClear}
          >
            <Trash2 size={22} color={colors.textPrimary} strokeWidth={1.6} />
          </Pressable>
        ) : null
      }
    >
      <SegmentedControl
        options={tabOptions(saved.savedIds.length, saved.searches.length)}
        value={tab}
        onChange={setTab}
        style={styles.tabs}
      />
      {isProperties ? (
        <FlatList
          data={saved.properties}
          keyExtractor={item => item.id}
          renderItem={renderProperty}
          ItemSeparatorComponent={Separator}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={saved.refreshing}
              onRefresh={saved.refresh}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            saved.loading ? (
              <ActivityIndicator color={colors.primary} style={styles.loader} />
            ) : (
              <EmptyState
                icon={Heart}
                title="No saved properties"
                message="Tap the heart on any property to save it here."
                actionLabel="Start searching"
                onAction={startSearching}
              />
            )
          }
        />
      ) : (
        <FlatList
          data={saved.searches}
          keyExtractor={item => item.id}
          renderItem={renderSearch}
          ItemSeparatorComponent={Separator}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptySearches}>
              <EmptyState
                icon={FolderHeart}
                title="No saved searches"
                message="Search for properties and tap the bell to get alerts for new matches."
              />
              <AppButton
                title="Start searching"
                onPress={startSearching}
                style={styles.fullButton}
              />
            </View>
          }
        />
      )}
    </ScreenLayout>
  );
}
