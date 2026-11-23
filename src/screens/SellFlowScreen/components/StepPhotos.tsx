import { ImagePlus, X } from 'lucide-react-native';
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { AppText, Badge } from '../../../components';
import { colors as brand, radius, spacing, useAppTheme } from '../../../theme';
import { MAX_PHOTOS } from '../data';
import { stepStyles } from './Step.styles';

type StepPhotosProps = {
  photos: string[];
  onAdd: () => void;
  onRemove: (uri: string) => void;
};

const GRID_GAP = spacing.xs;

export function StepPhotos({ photos, onAdd, onRemove }: StepPhotosProps) {
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  const tile = Math.floor((width - spacing.md * 2 - GRID_GAP * 2) / 3);

  return (
    <View style={stepStyles.container}>
      <View style={stepStyles.group}>
        <AppText variant="headerTitle">Photos</AppText>
        <AppText variant="label">
          Add up to {MAX_PHOTOS}. The first photo is the cover.
        </AppText>
      </View>
      {photos.length < MAX_PHOTOS ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add photos"
          onPress={onAdd}
          style={[styles.dropZone, { borderColor: colors.textMuted }]}
        >
          <ImagePlus size={28} color={colors.primary} strokeWidth={1.5} />
          <AppText variant="label">Add photos</AppText>
          <AppText muted>From your gallery or camera</AppText>
        </Pressable>
      ) : null}
      {photos.length > 0 ? (
        <View style={styles.grid}>
          {photos.map((uri, index) => (
            <View key={uri} style={{ width: tile, height: tile }}>
              <Image source={{ uri }} style={styles.thumb} />
              {index === 0 ? (
                <Badge label="Cover" tone="featured" style={styles.cover} />
              ) : null}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Remove photo ${index + 1}`}
                hitSlop={8}
                onPress={() => onRemove(uri)}
                style={styles.remove}
              >
                <X size={14} color={brand.white} strokeWidth={2.4} />
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  dropZone: {
    minHeight: 150,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    padding: spacing.md,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GRID_GAP },
  thumb: { width: '100%', height: '100%', borderRadius: radius.sm },
  cover: { position: 'absolute', left: 6, bottom: 6 },
  remove: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: brand.overlay,
  },
});
