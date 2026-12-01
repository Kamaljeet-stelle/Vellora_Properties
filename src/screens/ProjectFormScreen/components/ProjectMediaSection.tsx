import { FileText, ImagePlus, X } from 'lucide-react-native';
import { Image, Linking, Pressable, View } from 'react-native';
import { AppButton, AppText, Checkbox, FormSection, PhotoSlot, showToast, PropertyImage } from '../../../components';
import { useAppTheme } from '../../../theme';
import type {
  EditableProject,
  PickedPhoto,
  ProjectFormFiles,
} from '../../../types';
import { absoluteUrl, type FieldErrors } from '../data';
import { styles } from './ProjectMediaSection.styles';

type ProjectMediaSectionProps = {
  project: EditableProject | null;
  files: ProjectFormFiles;
  removedImageIds: string[];
  errors: FieldErrors;
  onPickCover: () => void;
  setCover: (p?: PickedPhoto) => void;
  onAddGallery: () => void;
  onRemoveGalleryPhoto: (uri: string) => void;
  onToggleRemovedImage: (id: string) => void;
};

function openBrochure(url: string) {
  Linking.openURL(absoluteUrl(url)).catch(() =>
    showToast('Could not open the brochure.', { type: 'error' }),
  );
}

/** "Photos & media": cover image, brochure (view only) and gallery. */
export function ProjectMediaSection({
  project,
  files,
  removedImageIds,
  errors,
  onPickCover,
  setCover,
  onAddGallery,
  onRemoveGalleryPhoto,
  onToggleRemovedImage,
}: ProjectMediaSectionProps) {
  const { colors } = useAppTheme();
  const brochureUrl = project?.brochureUrl;
  return (
    <FormSection title="Photos & media">
      <PhotoSlot
        label="Cover image"
        hint="JPG or PNG, up to 5 MB."
        errorText={errors.cover_image}
        pickedUri={files.cover?.uri}
        currentUri={project?.coverUrl}
        onPick={onPickCover}
        onClear={() => setCover(undefined)}
      />

      <View>
        <AppText variant="label" style={styles.label}>
          Brochure (PDF)
        </AppText>
        {brochureUrl ? (
          <Pressable
            accessibilityRole="link"
            hitSlop={6}
            onPress={() => openBrochure(brochureUrl)}
            style={styles.link}
          >
            <FileText size={16} color={colors.primary} />
            <AppText variant="label" color={colors.primary}>
              Current brochure
            </AppText>
          </Pressable>
        ) : null}
        <AppText
          variant="caption"
          color={errors.brochure ? colors.danger : undefined}
          muted={!errors.brochure}
          style={styles.below}
        >
          {errors.brochure ??
            'Upload or replace the brochure on welvorra.com (PDF, up to 20 MB).'}
        </AppText>
      </View>

      <View>
        <AppText variant="label" style={styles.label}>
          Gallery
        </AppText>
        {project?.images.length ? (
          <View style={styles.wrap}>
            {project.images.map(img => (
              <View
                key={img.id}
                style={[
                  styles.tile,
                  {
                    borderColor: colors.border,
                    backgroundColor: colors.background,
                  },
                ]}
              >
                <PropertyImage uri={img.url} style={styles.tileImage} />
                <Checkbox
                  label="Remove"
                  checked={removedImageIds.includes(img.id)}
                  onChange={() => onToggleRemovedImage(img.id)}
                />
              </View>
            ))}
          </View>
        ) : null}
        {files.gallery.length ? (
          <View style={[styles.wrap, styles.newPhotos]}>
            {files.gallery.map(p => (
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
        <AppText
          variant="caption"
          color={errors.gallery ? colors.danger : undefined}
          muted={!errors.gallery}
          style={styles.below}
        >
          {errors.gallery ?? 'Each photo up to 5 MB.'}
        </AppText>
      </View>
    </FormSection>
  );
}
