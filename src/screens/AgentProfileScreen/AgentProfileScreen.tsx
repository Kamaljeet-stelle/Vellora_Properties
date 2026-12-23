import { UserX } from 'lucide-react-native';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  type ListRenderItemInfo,
} from 'react-native';
import {
  ContactButtons,
  EmptyState,
  PropertyCard,
  ScreenLayout,
} from '../../components';
import {
  useContactAgent,
  useSavedProperties,
  type ContactChannel,
} from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { Property } from '../../types';
import { ProfileHeader } from './components';
import { useAgentProfile } from './hooks/useAgentProfile';
import { styles } from './styles';

type Props = RootStackScreenProps<'AgentProfile'>;

export function AgentProfileScreen({ navigation, route }: Props) {
  const { agentId } = route.params;
  const { colors } = useAppTheme();
  const {
    agent,
    agentLoading,
    properties,
    loading,
    refreshing,
    error,
    refresh,
  } = useAgentProfile(agentId);
  const { savedIds, toggle } = useSavedProperties();
  const contact = useContactAgent();

  const openProperty = useCallback(
    (id: string) => navigation.navigate('PropertyDetails', { propertyId: id }),
    [navigation],
  );

  const onCardContact = useCallback(
    (channel: ContactChannel, property: Property) => {
      if (agent) {
        contact(channel, agent, property);
      }
    },
    [agent, contact],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Property>) => (
      <PropertyCard
        property={item}
        variant="full"
        saved={savedIds.includes(item.id)}
        onPress={openProperty}
        onToggleSave={toggle}
        onContact={onCardContact}
      />
    ),
    [savedIds, openProperty, toggle, onCardContact],
  );

  if (!agent) {
    return (
      <ScreenLayout title="Profile">
        {agentLoading ? (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        ) : (
          <EmptyState
            icon={UserX}
            title="Agent not found"
            message="This agent profile is no longer available."
            actionLabel="Find an agent"
            onAction={() => navigation.replace('FindAgent')}
          />
        )}
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      title="Profile"
      footer={
        <ContactButtons
          agent={agent}
          variant="full"
          onPress={channel => contact(channel, agent)}
        />
      }
    >
      <FlatList
        data={properties}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListHeaderComponent={<ProfileHeader agent={agent} />}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : (
            <EmptyState
              title={
                error ? "Couldn't load listings" : 'No properties for sale'
              }
              message={
                error ?? `${agent.name} has no active listings right now.`
              }
              actionLabel={error ? 'Try again' : undefined}
              onAction={error ? refresh : undefined}
            />
          )
        }
      />
    </ScreenLayout>
  );
}
