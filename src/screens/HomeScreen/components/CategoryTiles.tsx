import {
  Briefcase,
  Building2,
  Hotel,
  House,
  Houses,
  LandPlot,
  Store,
  type LucideIcon,
} from 'lucide-react-native';
import { useCallback } from 'react';
import { FlatList, Pressable, type ListRenderItemInfo } from 'react-native';
import { AppText, IconTile } from '../../../components';
import type { PropertyType } from '../../../types';

import type { HomeCategory } from '../data';
import { styles } from './CategoryTiles.styles';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  apartment: Building2,
  villa: House,
  townhouse: Houses,
  penthouse: Hotel,
  plot: LandPlot,
  office: Briefcase,
  shop: Store,
};

type CategoryTilesProps = {
  categories: HomeCategory[];
  onSelect: (type: PropertyType, label: string) => void;
};

/** Horizontal row of white icon tiles: Apartments, Villas, ... */
export function CategoryTiles({ categories, onSelect }: CategoryTilesProps) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<HomeCategory>) => (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={item.label}
        onPress={() => onSelect(item.type, item.label)}
        style={styles.item}
      >
        <IconTile
          icon={CATEGORY_ICONS[item.type] ?? Building2}
          tone="white"
          size={58}
        />
        <AppText muted>{item.label}</AppText>
      </Pressable>
    ),
    [onSelect],
  );

  return (
    <FlatList
      data={categories}
      keyExtractor={item => item.type}
      renderItem={renderItem}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    />
  );
}
