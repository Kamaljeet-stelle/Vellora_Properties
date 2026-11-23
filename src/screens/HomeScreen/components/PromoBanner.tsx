import { Image, Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { colors as brand, remoteImages } from '../../../theme';
import { GradientOverlay, type GradientStop } from '../../../components';
import { styles } from './PromoBanner.styles';

const IMAGE_FADE: GradientStop[] = [
  { offset: 0, color: brand.primary, opacity: 1 },
  { offset: 0.55, color: brand.primary, opacity: 0.1 },
  { offset: 1, color: brand.primary, opacity: 0 },
];

/** Maroon "List your property for sale" card with sand CTA. */
export function PromoBanner({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.banner}>
      <View style={styles.art}>
        <Image
          source={{ uri: remoteImages.promoBanner }}
          style={styles.image}
          resizeMode="cover"
        />
        <GradientOverlay stops={IMAGE_FADE} direction="horizontal" />
      </View>
      <AppText variant="sectionTitle" color={brand.white} style={styles.title}>
        List your property{'\n'}for sale
      </AppText>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
      >
        <AppText variant="label" color={brand.ink}>
          + Post a property
        </AppText>
      </Pressable>
    </View>
  );
}
