import { MessageSquare } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  AppText,
  EmptyState,
  ScreenLayout,
  SearchBar,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { OwnerLead } from '../../types';
import { StatusTabs } from '../../components';
import { plural } from '../../utils';
import { PickerField } from '../../components';
import { LeadCard } from './components';
import { useOwnerEnquiries } from './hooks/useOwnerEnquiries';
import { styles } from './styles';

type Props = RootStackScreenProps<'OwnerEnquiries'>;

function Separator() {
  return <View style={styles.separator} />;
}

/** Owner "Enquiries" (/owner/enquiries) or agent "Leads" (/agent/leads): same page. */
export function OwnerEnquiriesScreen({ navigation, route }: Props) {
  const area = route.params?.area ?? 'owner';
  const noun = area === 'agent' ? 'leads' : 'enquiries';
  const { colors } = useAppTheme();
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const list = useOwnerEnquiries({ status, source, search }, area);
  const { busyId, save, meta } = list;
  const total = meta?.overallTotal ?? 0;
  const statuses = useMemo(() => meta?.statuses ?? [], [meta]);
  const sources = useMemo(() => meta?.sources ?? [], [meta]);

  const onQueryChange = useCallback((text: string) => {
    setQuery(text);
    if (!text.trim()) {
      setSearch('');
    }
  }, []);

  const openSubject = useCallback(
    (slug: string) => navigation.navigate('PropertyDetails', { propertyId: slug }),
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<OwnerLead>>(
    ({ item }) => (
      <LeadCard
        lead={item}
        statuses={statuses}
        busy={busyId === item.id}
        onSave={save}
        onOpenSubject={openSubject}
      />
    ),
    [busyId, openSubject, save, statuses],
  );

  const empty = list.loading ? (
    <ActivityIndicator color={colors.primary} style={styles.loader} />
  ) : list.error ? (
    <EmptyState
      title={`Couldn't load your ${noun}`}
      message={list.error}
      actionLabel="Try again"
      onAction={list.refresh}
    />
  ) : (
    <EmptyState
      icon={MessageSquare}
      title={`No ${noun} in this view`}
      message="Messages about your properties will show up here."
    />
  );

  return (
    <ScreenLayout title={area === 'agent' ? 'Leads' : 'Enquiries'}>
      <View style={styles.header}>
        <AppText variant="caption" muted>
          {plural(total, 'message')} from people interested in your properties.
        </AppText>
        <SearchBar
          placeholder="Search name, email or phone"
          value={query}
          onChangeText={onQueryChange}
          onSubmit={() => setSearch(query.trim())}
        />
        <PickerField
          options={sources}
          emptyLabel="All sources"
          value={source}
          onChange={setSource}
          placeholder="Source"
        />
      </View>
      <StatusTabs
        total={total}
        tabs={meta?.statusTabs ?? []}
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
