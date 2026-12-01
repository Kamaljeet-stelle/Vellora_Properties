import { Building2, Plus } from 'lucide-react-native';
import { useCallback } from 'react';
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
  appAlert,
} from '../../components';
import { useRefreshOnFocus } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { AgentProject } from '../../types';
import { AgentProjectCard } from './components';
import { useAgentProjects } from './hooks/useAgentProjects';
import { styles } from './styles';

type Props = RootStackScreenProps<'AgentProjects'>;

function Separator() {
  return <View style={styles.separator} />;
}

/** Agent "My projects" (welvorra.com /agent/projects). */
export function AgentProjectsScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const list = useAgentProjects();
  const { busyId, remove } = list;
  useRefreshOnFocus(list.reload);

  const addProject = useCallback(
    () => navigation.navigate('ProjectForm'),
    [navigation],
  );
  const onEdit = useCallback(
    (p: AgentProject) => navigation.navigate('ProjectForm', { projectId: p.id }),
    [navigation],
  );
  // The app has no project details screen; "View" opens New Projects.
  const onView = useCallback(
    () => navigation.navigate('NewProjects'),
    [navigation],
  );
  const onDelete = useCallback(
    (p: AgentProject) =>
      appAlert(`Delete ${p.name}?`, undefined, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => remove(p) },
      ]),
    [remove],
  );

  const renderItem = useCallback<ListRenderItem<AgentProject>>(
    ({ item }) => (
      <AgentProjectCard
        project={item}
        busy={busyId === item.id}
        onEdit={onEdit}
        onView={onView}
        onDelete={onDelete}
      />
    ),
    [busyId, onDelete, onEdit, onView],
  );

  const empty = list.loading ? (
    <ActivityIndicator color={colors.primary} style={styles.loader} />
  ) : list.error ? (
    <EmptyState
      title="Couldn't load your projects"
      message={list.error}
      actionLabel="Try again"
      onAction={list.refresh}
    />
  ) : (
    <EmptyState
      icon={Building2}
      title="No projects yet"
      message="Add a launch and it appears on the New Projects page."
      actionLabel="Add project"
      onAction={addProject}
    />
  );

  return (
    <ScreenLayout title="My projects">
      <View style={styles.header}>
        <AppText variant="caption" muted style={styles.flex}>
          Add an off-plan project and it shows on New Projects.
        </AppText>
        <AppButton
          title="Add project"
          icon={Plus}
          size="sm"
          fullWidth={false}
          onPress={addProject}
        />
      </View>
      <FlatList
        data={list.items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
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
