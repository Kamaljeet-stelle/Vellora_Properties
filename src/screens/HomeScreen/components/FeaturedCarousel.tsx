import { useCallback } from 'react';
import { FlatList, View, type ListRenderItemInfo } from 'react-native';
import { PropertyCard, SectionHeader } from '../../../components';
import type { Property } from '../../../types';

import { styles } from './FeaturedCarousel.styles';

const CARD_WIDTH = 250;

type FeaturedCarouselProps = {
  title: string;
  properties: Property[];
  savedIds: string[];
  onSeeAll: () => void;
  onOpen: (id: string) => void;
  onToggleSave: (id: string) => void;
};

export function FeaturedCarousel({
  title,
  properties,
  savedIds,
  onSeeAll,
  onOpen,
  onToggleSave,
}: FeaturedCarouselProps) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Property>) => (
      <PropertyCard
        property={item}
        variant="carousel"
        width={CARD_WIDTH}
        saved={savedIds.includes(item.id)}
        onPress={onOpen}
        onToggleSave={onToggleSave}
      />
    ),
    [savedIds, onOpen, onToggleSave],
  );

  if (!properties.length) {
    return null;
  }
  return (
    <View style={styles.section}>
      <SectionHeader title={title} onAction={onSeeAll} style={styles.header} />
      <FlatList
        data={properties}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
