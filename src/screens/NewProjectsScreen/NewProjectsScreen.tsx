import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  type ListRenderItemInfo,
} from 'react-native';
import { EmptyState, ProjectCard, ScreenLayout } from '../../components';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchProjectsService } from '../../services/catalog.services';
import { useAppTheme } from '../../theme';
import type { Project } from '../../types';
import { styles } from './styles';

type Props = RootStackScreenProps<'NewProjects'>;

export function NewProjectsScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const { data, loading, refreshing, error, refresh } =
    useAsyncData(fetchProjectsService);

  const openProject = useCallback(
    (project: Project) =>
      navigation.navigate('Listings', {
        title: project.name,
        filters: { completion: 'off-plan' },
      }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Project>) => (
      <ProjectCard project={item} showListed onPress={openProject} />
    ),
    [openProject],
  );

  return (
    <ScreenLayout title="New Projects">
      <FlatList
        data={data ?? []}
        keyExtractor={item => item.id}
        renderItem={renderItem}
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
              title={error ? "Couldn't load projects" : 'No new projects yet'}
              message={error ?? 'Check back soon for upcoming launches.'}
              actionLabel={error ? 'Try again' : undefined}
              onAction={error ? refresh : undefined}
            />
          )
        }
      />
    </ScreenLayout>
  );
}
