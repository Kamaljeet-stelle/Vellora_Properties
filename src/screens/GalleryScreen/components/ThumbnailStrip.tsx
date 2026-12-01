import { useCallback, useEffect, useRef } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  type ListRenderItemInfo,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors as brand, radius, spacing } from '../../../theme';
import { PropertyImage } from '../../../components';

const THUMB_SIZE = 56;
const THUMB_GAP = spacing.xs;

type ThumbnailStripProps = {
  images: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  style?: StyleProp<ViewStyle>;
};

/** Bottom row of thumbnails; the selected one gets a white border. */
export function ThumbnailStrip({
  images,
  selectedIndex,
  onSelect,
  style,
}: ThumbnailStripProps) {
  const listRef = useRef<FlatList<string>>(null);

  useEffect(() => {
    if (images.length > 0) {
      listRef.current?.scrollToIndex({
        index: selectedIndex,
        animated: true,
        viewPosition: 0.5,
      });
    }
  }, [selectedIndex, images.length]);

  const getItemLayout = useCallback(
    (_: ArrayLike<string> | null | undefined, i: number) => ({
      length: THUMB_SIZE + THUMB_GAP,
      offset: (THUMB_SIZE + THUMB_GAP) * i,
      index: i,
    }),
    [],
  );

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<string>) => {
      const selected = index === selectedIndex;
      return (
        <Pressable
          accessibilityRole="imagebutton"
          accessibilityLabel={`Show photo ${index + 1}`}
          accessibilityState={{ selected }}
          onPress={() => onSelect(index)}
          style={[styles.thumb, selected && styles.selected]}
        >
          <PropertyImage uri={item} style={styles.image} />
        </Pressable>
      );
    },
    [selectedIndex, onSelect],
  );

  return (
    <FlatList
      ref={listRef}
      data={images}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item, i) => `${i}-${item}`}
      renderItem={renderItem}
      getItemLayout={getItemLayout}
      extraData={selectedIndex}
      style={styles.list}
      contentContainerStyle={[styles.content, style]}
      ListEmptyComponent={null}
    />
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 0 },
  content: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    marginRight: THUMB_GAP,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  selected: { borderColor: brand.white },
  image: { width: '100%', height: '100%' },
});
