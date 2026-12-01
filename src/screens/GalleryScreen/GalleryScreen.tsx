import { Share2, X } from 'lucide-react-native';
import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Share,
  View,
  useWindowDimensions,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, appAlert, PropertyImage } from '../../components';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchPropertyService } from '../../services/property.services';
import { colors as brand } from '../../theme';
import { ThumbnailStrip } from './components';
import { styles } from './styles';

type Props = RootStackScreenProps<'Gallery'>;

export function GalleryScreen({ navigation, route }: Props) {
  const { propertyId, index: initialIndex = 0 } = route.params;
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const pagerRef = useRef<FlatList<string>>(null);
  const [index, setIndex] = useState(initialIndex);
  const { data: property, loading } = useAsyncData(
    () => fetchPropertyService(propertyId),
    propertyId,
  );
  const images = property?.images ?? [];

  const onMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) =>
      setIndex(Math.round(event.nativeEvent.contentOffset.x / width)),
    [width],
  );

  const selectImage = useCallback((next: number) => {
    setIndex(next);
    pagerRef.current?.scrollToIndex({ index: next, animated: true });
  }, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<string> | null | undefined, i: number) => ({
      length: width,
      offset: width * i,
      index: i,
    }),
    [width],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<string>) => (
      <View style={[styles.page, { width }]}>
        <PropertyImage
          uri={item}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    ),
    [width],
  );

  const onShare = async () => {
    if (!property) {
      return;
    }
    try {
      await Share.share({ message: property.title, url: images[index] });
    } catch {
      appAlert('Unable to share', 'Please try again.');
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: brand.black }]}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={12}
          onPress={navigation.goBack}
          style={styles.side}
        >
          <X size={26} color={brand.white} strokeWidth={1.8} />
        </Pressable>
        <AppText
          variant="headerTitle"
          color={brand.white}
          center
          style={styles.title}
        >
          {images.length ? `${index + 1}/${images.length}` : ''}
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Share"
          hitSlop={12}
          onPress={onShare}
          style={[styles.side, styles.right]}
        >
          <Share2 size={22} color={brand.white} strokeWidth={1.8} />
        </Pressable>
      </View>
      {images.length > 0 ? (
        <FlatList
          ref={pagerRef}
          data={images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={Math.min(initialIndex, images.length - 1)}
          getItemLayout={getItemLayout}
          keyExtractor={(item, i) => `${i}-${item}`}
          renderItem={renderItem}
          onMomentumScrollEnd={onMomentumScrollEnd}
          style={styles.pager}
          ListEmptyComponent={null}
        />
      ) : (
        <View style={[styles.pager, styles.page]}>
          {loading ? (
            <ActivityIndicator color={brand.white} />
          ) : (
            <AppText color={brand.white}>No photos available</AppText>
          )}
        </View>
      )}
      <ThumbnailStrip
        images={images}
        selectedIndex={index}
        onSelect={selectImage}
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      />
    </View>
  );
}
