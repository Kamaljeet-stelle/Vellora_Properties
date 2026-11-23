import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { EmptyState, ScreenLayout, SearchBar } from '../../components';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchAgentsService } from '../../services/catalog.services';
import { useAppTheme } from '../../theme';
import type { Agent } from '../../types';
import { AgentCard } from './components';
import { useDebouncedValue } from '../../hooks';
import { styles } from './styles';

type Props = RootStackScreenProps<'FindAgent'>;

export function FindAgentScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query.trim());
  const { data, loading, error, refresh } = useAsyncData(
    () => fetchAgentsService(debouncedQuery),
    debouncedQuery,
  );

  const openAgent = useCallback(
    (agent: Agent) =>
      navigation.navigate('AgentProfile', { agentId: agent.id }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Agent>) => (
      <AgentCard agent={item} onPress={openAgent} />
    ),
    [openAgent],
  );

  const showLoader = loading && !data;

  return (
    <ScreenLayout title="Find An Agent">
      <View style={styles.search}>
        <SearchBar
          placeholder="Name or agency"
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <FlatList
        data={data ?? []}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          showLoader ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : (
            <EmptyState
              title={error ? "Couldn't load agents" : 'No agents found'}
              message={error ?? 'Try a different name or agency.'}
              actionLabel={error ? 'Try again' : undefined}
              onAction={error ? refresh : undefined}
            />
          )
        }
      />
    </ScreenLayout>
  );
}
