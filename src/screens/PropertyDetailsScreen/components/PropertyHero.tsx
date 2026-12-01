import {
  Camera,
  ChevronLeft,
  Heart,
  Share2,
  type LucideIcon,
} from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  FlatList,
  Pressable,
  View,
  useWindowDimensions,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Badge, PropertyImage } from '../../../components';
import { colors as brand, useAppTheme } from '../../../theme';
import { HERO_HEIGHT, styles } from './PropertyHero.styles';

type PropertyHeroProps = {
  images: string[];
  featured?: boolean;
  verified?: boolean;
  saved: boolean;
  onBack: () => void;
  onShare: () => void;
  onToggleSave: () => void;
  onOpenImage: (index: number) => void;
};

export function PropertyHero({
  images,
  featured,
  verified,
  saved,
  onBack,
  onShare,
  onToggleSave,
  onOpenImage,
}: PropertyHeroProps) {
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);

  const onMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) =>
      setIndex(Math.round(event.nativeEvent.contentOffset.x / width)),
    [width],
  );

  const renderItem = useCallback(
    ({ item, index: i }: ListRenderItemInfo<string>) => (
      <Pressable
        accessibilityRole="imagebutton"
        accessibilityLabel={`Open photo ${i + 1}`}
        onPress={() => onOpenImage(i)}
      >
        <PropertyImage uri={item} style={[styles.image, { width }]} />
      </Pressable>
    ),
    [width, onOpenImage],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<string> | null | undefined, i: number) => ({
      length: width,
      offset: width * i,
      index: i,
    }),
    [width],
  );

  return (
    <View style={[styles.hero, { backgroundColor: colors.surfaceMuted }]}>
      <FlatList
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, i) => `${i}-${item}`}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        onMomentumScrollEnd={onMomentumScrollEnd}
        ListEmptyComponent={<View style={{ width, height: HERO_HEIGHT }} />}
      />
      <View
        pointerEvents="box-none"
        style={[styles.topBar, { top: insets.top + 8 }]}
      >
        <HeroButton icon={ChevronLeft} label="Back" onPress={onBack} />
        <View style={styles.actions}>
          <HeroButton icon={Share2} label="Share" onPress={onShare} />
          <HeroButton
            icon={Heart}
            label={saved ? 'Remove from saved' : 'Save property'}
            onPress={onToggleSave}
            filled={saved}
          />
        </View>
      </View>
      <View pointerEvents="none" style={styles.badges}>
        {featured ? <Badge label="Featured" tone="featured" size="md" /> : null}
        {verified ? <Badge label="Verified" tone="verified" size="md" /> : null}
      </View>
      {images.length > 0 ? (
        <View
          pointerEvents="none"
          style={[styles.counter, { backgroundColor: brand.overlay }]}
        >
          <Camera size={15} color={brand.white} strokeWidth={1.8} />
          <AppText variant="label" color={brand.white}>
            {index + 1}/{images.length}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

type HeroButtonProps = {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  filled?: boolean;
};

function HeroButton({ icon: Icon, label, onPress, filled }: HeroButtonProps) {
  const { colors } = useAppTheme();
  const tint = filled ? colors.primary : brand.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      onPress={onPress}
      style={[styles.button, { backgroundColor: brand.white }]}
    >
      <Icon
        size={20}
        color={tint}
        fill={filled ? tint : 'transparent'}
        strokeWidth={1.8}
      />
    </Pressable>
  );
}
