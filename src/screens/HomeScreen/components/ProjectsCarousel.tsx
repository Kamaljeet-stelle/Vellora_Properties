import { useCallback } from 'react';
import { FlatList, View, type ListRenderItemInfo } from 'react-native';
import { ProjectCard, SectionHeader } from '../../../components';
import type { Project } from '../../../types';

import { styles } from './ProjectsCarousel.styles';

const CARD_WIDTH = 260;

type ProjectsCarouselProps = {
  projects: Project[];
  onSeeAll: () => void;
  onOpen: (project: Project) => void;
};

export function ProjectsCarousel({
  projects,
  onSeeAll,
  onOpen,
}: ProjectsCarouselProps) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Project>) => (
      <ProjectCard project={item} width={CARD_WIDTH} onPress={onOpen} />
    ),
    [onOpen],
  );

  if (!projects.length) {
    return null;
  }
  return (
    <View style={styles.section}>
      <SectionHeader
        title="New Projects"
        onAction={onSeeAll}
        style={styles.header}
      />
      <FlatList
        data={projects}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
