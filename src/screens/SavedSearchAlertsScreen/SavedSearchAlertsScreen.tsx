import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  type ListRenderItem,
} from 'react-native';
import { EmptyState, OptionSheet, ScreenLayout } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { AccountSavedSearch } from '../../types';
import {
  SavedSearchAlertRow,
  SavedSearchesEmpty,
  SearchesSummary,
} from './components';
import { filtersFromSearchUrl } from './data';
import { useSavedSearchAlerts } from './hooks/useSavedSearchAlerts';
import { styles } from './styles';

type Props = RootStackScreenProps<'SavedSearchAlerts'>;

function Separator() {
  return <View style={styles.separator} />;
}

export function SavedSearchAlertsScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const alerts = useSavedSearchAlerts();
  const { frequencies, busyId, setFrequency, toggleActive, confirmRemove } =
    alerts;
  const [picking, setPicking] = useState<AccountSavedSearch | null>(null);

  const newSearch = useCallback(
    () => navigation.navigate('Listings'),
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

  const renderItem = useCallback<ListRenderItem<AccountSavedSearch>>(
    ({ item }) => (
      <SavedSearchAlertRow
        search={item}
        frequencyLabel={
          frequencies.find(f => f.value === item.alertFrequency)?.label ??
          item.alertLabel
        }
        busy={busyId === item.id}
        onPickFrequency={setPicking}
        onToggleActive={toggleActive}
        onDelete={confirmRemove}
        onOpen={openSearch}
      />
    ),
    [busyId, confirmRemove, frequencies, openSearch, toggleActive],
  );

  const closePicker = useCallback(() => setPicking(null), []);
  const pickFrequency = useCallback(
    (value: string) => {
      if (picking) {
        setFrequency(picking, value);
      }
    },
    [picking, setFrequency],
  );

  return (
    <ScreenLayout title="Saved Searches">
      <FlatList
        data={alerts.searches}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={alerts.refreshing}
            onRefresh={alerts.refresh}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          alerts.searches.length > 0 ? (
            <SearchesSummary
              count={alerts.searches.length}
              limit={alerts.limit}
              onNewSearch={newSearch}
            />
          ) : null
        }
        ListEmptyComponent={
          alerts.loading ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : alerts.error ? (
            <EmptyState
              title="Unable to load saved searches"
              message={alerts.error}
              actionLabel="Try again"
              onAction={alerts.refresh}
            />
          ) : (
            <SavedSearchesEmpty limit={alerts.limit} onNewSearch={newSearch} />
          )
        }
      />
      <OptionSheet
        visible={picking !== null}
        title="Alert frequency"
        options={frequencies}
        value={picking?.alertFrequency}
        onSelect={pickFrequency}
        onClose={closePicker}
      />
    </ScreenLayout>
  );
}
