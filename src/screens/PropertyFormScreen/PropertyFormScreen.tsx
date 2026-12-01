import { useCallback } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import {
  AppButton,
  AppText,
  EmptyState,
  ScreenLayout,
} from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { colors as brand, useAppTheme } from '../../theme';
import {
  AmenitiesSection,
  BasicsSection,
  MediaSection,
  MoreDetailsSection,
  SizeSection,
} from './components';
import { MAX_GALLERY_PICK } from './data';
import { useImagePicker } from '../../hooks';
import { useListingForm } from './hooks/useListingForm';
import { styles } from './styles';

type Props = RootStackScreenProps<'PropertyForm'>;

/** Add / edit a property (welvorra.com /owner|/agent /listings/create & /{id}/edit). */
export function PropertyFormScreen({ navigation, route }: Props) {
  const listingId = route.params?.listingId;
  const area = route.params?.area ?? 'owner';
  const { colors } = useAppTheme();
  const form = useListingForm(listingId, area);
  const pickImages = useImagePicker();
  const { listing, options, setCover, setFloorPlan, addGallery, save } = form;

  const subtitle = listing
    ? [listing.reference ?? 'Draft', listing.statusLabel]
        .filter(Boolean)
        .join(' · ')
    : 'Save a draft, or send it for review when the details and cover photo are ready.';

  const pickCover = useCallback(async () => {
    const [p] = await pickImages(1);
    if (p) {
      setCover(p);
    }
  }, [pickImages, setCover]);

  const pickFloorPlan = useCallback(async () => {
    const [p] = await pickImages(1);
    if (p) {
      setFloorPlan(p);
    }
  }, [pickImages, setFloorPlan]);

  const pickGallery = useCallback(async () => {
    const picked = await pickImages(MAX_GALLERY_PICK);
    if (picked.length) {
      addGallery(picked);
    }
  }, [addGallery, pickImages]);

  const onSave = useCallback(
    async (submit: boolean) => {
      if (await save(submit)) {
        navigation.goBack();
      }
    },
    [navigation, save],
  );

  // Website wording: owners "Add property", agents "Add listing".
  const title = listingId
    ? 'Edit property'
    : area === 'agent'
    ? 'Add listing'
    : 'Add property';
  const busy = form.saving !== null;

  if (form.loading || !options) {
    return (
      <ScreenLayout title={title}>
        {form.loading ? (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        ) : (
          <EmptyState
            title="Couldn't load the form"
            message={form.error ?? 'Please try again.'}
            actionLabel="Try again"
            onAction={form.retry}
          />
        )}
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      title={title}
      footer={
        <View style={styles.footer}>
          <AppButton
            title={form.saving === 'draft' ? 'Saving…' : 'Save draft'}
            variant="light"
            disabled={busy}
            onPress={() => onSave(false)}
            style={styles.footerButton}
          />
          <AppButton
            title={form.saving === 'review' ? 'Submitting…' : 'Submit for review'}
            disabled={busy}
            onPress={() => onSave(true)}
            style={styles.footerButton}
          />
        </View>
      }
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <AppText variant="caption" muted>
            {subtitle}
          </AppText>
          {listing?.rejectionReason ? (
            <View
              style={[styles.banner, { backgroundColor: brand.dangerSoft }]}
            >
              <AppText variant="label" color={colors.danger}>
                {listing.rejectionReason}
              </AppText>
            </View>
          ) : null}
          <BasicsSection
            values={form.values}
            errors={form.errors}
            setField={form.setField}
            options={options}
          />
          <SizeSection
            values={form.values}
            errors={form.errors}
            setField={form.setField}
            options={options}
          />
          <MediaSection
            listing={listing}
            photos={form.photos}
            errors={form.errors}
            onPickCover={pickCover}
            onPickFloorPlan={pickFloorPlan}
            onAddGallery={pickGallery}
            setCover={setCover}
            setFloorPlan={setFloorPlan}
            onRemoveGalleryPhoto={form.removeGalleryPhoto}
            onToggleRemovedImage={form.toggleRemovedImage}
          />
          <AmenitiesSection
            values={form.values}
            errors={form.errors}
            setField={form.setField}
            options={options}
          />
          <MoreDetailsSection
            values={form.values}
            errors={form.errors}
            setField={form.setField}
            options={options}
          />
          {form.errors.form ? (
            <AppText variant="caption" color={colors.danger}>
              {form.errors.form}
            </AppText>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenLayout>
  );
}
