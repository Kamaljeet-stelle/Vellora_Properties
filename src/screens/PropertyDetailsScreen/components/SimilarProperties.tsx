import { useCallback } from 'react';
import { FlatList, StyleSheet, type ListRenderItemInfo } from 'react-native';
import { PropertyCard } from '../../../components';
import { spacing } from '../../../theme';
import type { Property } from '../../../types';
import { DetailsSection } from './DetailsSection';

const CARD_WIDTH = 250;

type SimilarPropertiesProps = {
  properties: Property[];
  savedIds: string[];
  onPress: (id: string) => void;
  onToggleSave: (id: string) => void;
};

/** Horizontal carousel of similar listings, bleeding to the screen edge. */
export function SimilarProperties({
  properties,
  savedIds,
  onPress,
  onToggleSave,
}: SimilarPropertiesProps) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Property>) => (
      <PropertyCard
        property={item}
        variant="carousel"
        width={CARD_WIDTH}
        saved={savedIds.includes(item.id)}
        onPress={onPress}
        onToggleSave={onToggleSave}
      />
    ),
    [savedIds, onPress, onToggleSave],
  );

  if (properties.length === 0) {
    return null;
  }

  return (
    <DetailsSection title="Similar Properties">
      <FlatList
        data={properties}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        style={styles.list}
        contentContainerStyle={styles.content}
        ListEmptyComponent={null}
      />
    </DetailsSection>
  );
}

const styles = StyleSheet.create({
  list: { marginHorizontal: -spacing.md },
  content: { paddingHorizontal: spacing.md, gap: spacing.sm },
});
