import { ImagePlus, X } from 'lucide-react-native';
import { Image, Pressable, View } from 'react-native';
import { AppButton, AppText, Checkbox, FormSection, PhotoSlot, PropertyImage } from '../../../components';
import { useAppTheme } from '../../../theme';
import type {
  EditableListing,
  ListingFormPhotos,
  PickedPhoto,
} from '../../../types';
import type { FieldErrors } from '../data';
import { styles } from './MediaSection.styles';

type MediaSectionProps = {
  listing: EditableListing | null;
  photos: ListingFormPhotos;
  errors: FieldErrors;
  onPickCover: () => void;
  onPickFloorPlan: () => void;
  onAddGallery: () => void;
  setCover: (p?: PickedPhoto) => void;
  setFloorPlan: (p?: PickedPhoto) => void;
  onRemoveGalleryPhoto: (uri: string) => void;
  onToggleRemovedImage: (id: string) => void;
};

export function MediaSection({
  listing,
  photos,
  errors,
  onPickCover,
  onPickFloorPlan,
  onAddGallery,
  setCover,
  setFloorPlan,
  onRemoveGalleryPhoto,
  onToggleRemovedImage,
}: MediaSectionProps) {
  const { colors } = useAppTheme();
  return (
    <FormSection title="Photos & media">
      <PhotoSlot
        label="Cover photo"
        hint="JPG or PNG, up to 5 MB. Required to submit for review."
        errorText={errors.cover_image}
        pickedUri={photos.cover?.uri}
        currentUri={listing?.coverUrl}
        onPick={onPickCover}
        onClear={() => setCover(undefined)}
      />
      <PhotoSlot
        label="Floor plan"
        errorText={errors.floor_plan}
        pickedUri={photos.floorPlan?.uri}
        currentUri={listing?.floorPlanUrl}
        currentLabel="Current floor plan"
        onPick={onPickFloorPlan}
        onClear={() => setFloorPlan(undefined)}
      />
      <View>
        <AppText variant="label" style={styles.label}>
          Gallery
        </AppText>
        {listing?.images.length ? (
          <View style={styles.wrap}>
            {listing.images.map(img => (
              <View
                key={img.id}
                style={[
                  styles.tile,
                  { borderColor: colors.border, backgroundColor: colors.background },
                ]}
              >
                <PropertyImage uri={img.url} style={styles.tileImage} />
                <Checkbox
                  label="Remove"
                  checked={photos.removedImageIds.includes(img.id)}
                  onChange={() => onToggleRemovedImage(img.id)}
                />
              </View>
            ))}
          </View>
        ) : null}
        {photos.gallery.length ? (
          <View style={[styles.wrap, styles.newPhotos]}>
            {photos.gallery.map(p => (
              <View key={p.uri}>
                <Image source={{ uri: p.uri }} style={styles.tileImage} />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Remove photo"
                  hitSlop={8}
                  onPress={() => onRemoveGalleryPhoto(p.uri)}
                  style={[styles.clear, { backgroundColor: colors.primary }]}
                >
                  <X size={14} color={colors.onPrimary} />
                </Pressable>
              </View>
            ))}
          </View>
        ) : null}
        <AppButton
          title="Add photos"
          icon={ImagePlus}
          variant="light"
          size="sm"
          fullWidth={false}
          onPress={onAddGallery}
          style={styles.addGallery}
        />
        {errors.gallery ? (
          <AppText variant="caption" color={colors.danger} style={styles.below}>
            {errors.gallery}
          </AppText>
        ) : null}
      </View>
    </FormSection>
  );
}
