import { Handshake } from 'lucide-react-native';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  View,
  type ListRenderItem,
} from 'react-native';
import {
  AppText,
  EmptyState,
  ScreenLayout,
  appAlert,
} from '../../components';
import { useAppTheme } from '../../theme';
import type { AgentRequest } from '../../types';
import {
  AgentChoiceCard,
  AgentRequestCard,
  AgentRequestFormCard,
} from './components';
import { useAgentRequests } from './hooks/useAgentRequests';
import { styles } from './styles';

function Separator() {
  return <View style={styles.separator} />;
}

/** "Sell with an Agent" (welvorra.com /owner/agent-requests). */
export function AgentRequestsScreen() {
  const { colors } = useAppTheme();
  const page = useAgentRequests();
  const { withdraw, withdrawingId, meta } = page;

  const confirmWithdraw = useCallback(
    (r: AgentRequest) =>
      appAlert(
        'Withdraw this request?',
        'The agent will no longer be asked to call you.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Withdraw',
            style: 'destructive',
            onPress: () => withdraw(r.id),
          },
        ],
      ),
    [withdraw],
  );

  const renderItem = useCallback<ListRenderItem<AgentRequest>>(
    ({ item }) => (
      <AgentRequestCard
        request={item}
        withdrawing={withdrawingId === item.id}
        disabled={withdrawingId !== null}
        onWithdraw={confirmWithdraw}
      />
    ),
    [confirmWithdraw, withdrawingId],
  );

  const header = (
    <View style={styles.header}>
      <AppText variant="caption" muted>
        Ask an agent to sell your property, or let Welvorra match you with one.
      </AppText>
      <AgentRequestFormCard
        form={page.form}
        errors={page.errors}
        properties={meta?.properties ?? []}
        agents={meta?.agents ?? []}
        sending={page.sending}
        setField={page.setField}
        onSubmit={page.send}
      />
      {meta?.agents.length ? (
        <View style={styles.agents}>
          {meta.agents.slice(0, 4).map(a => (
            <AgentChoiceCard key={a.id} agent={a} />
          ))}
        </View>
      ) : null}
    </View>
  );

  const empty = page.loading ? (
    <ActivityIndicator color={colors.primary} style={styles.loader} />
  ) : page.error ? (
    <EmptyState
      title="Couldn't load your requests"
      message={page.error}
      actionLabel="Try again"
      onAction={page.refresh}
    />
  ) : (
    <EmptyState
      icon={Handshake}
      title="No agent requests yet"
      message="Send a request and the agent will call you on the number above."
    />
  );

  return (
    <ScreenLayout title="Sell with an Agent">
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={page.items}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          ListHeaderComponent={header}
          ItemSeparatorComponent={Separator}
          ListEmptyComponent={empty}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          onEndReached={page.loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            page.loadingMore ? (
              <ActivityIndicator color={colors.primary} style={styles.more} />
            ) : null
          }
          refreshControl={
            <RefreshControl
              refreshing={page.refreshing}
              onRefresh={page.refresh}
              tintColor={colors.primary}
            />
          }
        />
      </KeyboardAvoidingView>
    </ScreenLayout>
  );
}
