import { useCallback } from 'react';
import {
  FlatList,
  ImageBackground,
  Pressable,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { AppText, SectionHeader } from '../../../components';
import type { Location } from '../../../types';
import { colors as brand } from '../../../theme';
import { GradientOverlay, type GradientStop } from '../../../components';
import { styles } from './PopularLocations.styles';

const TILE_SHADE: GradientStop[] = [
  { offset: 0.35, color: brand.black, opacity: 0 },
  { offset: 1, color: brand.black, opacity: 0.75 },
];

type PopularLocationsProps = {
  locations: Location[];
  onSelect: (location: Location) => void;
};

/** Photo tiles with "Dubai Marina / 3 for sale" over a dark gradient. */
export function PopularLocations({
  locations,
  onSelect,
}: PopularLocationsProps) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Location>) => (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={item.name}
        onPress={() => onSelect(item)}
      >
        <ImageBackground
          source={{ uri: item.image }}
          style={styles.tile}
          imageStyle={styles.image}
          resizeMode="cover"
        >
          <GradientOverlay stops={TILE_SHADE} style={styles.image} />
          <View style={styles.text}>
            <AppText
              variant="cardTitle"
              color={brand.white}
              numberOfLines={1}
              style={styles.name}
            >
              {item.name}
            </AppText>
            {item.count != null ? (
              <AppText variant="caption" color={brand.white}>
                {item.count} for sale
              </AppText>
            ) : null}
          </View>
        </ImageBackground>
      </Pressable>
    ),
    [onSelect],
  );

  if (!locations.length) {
    return null;
  }
  return (
    <View style={styles.section}>
      <SectionHeader title="Popular Locations" style={styles.header} />
      <FlatList
        data={locations}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
