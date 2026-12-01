import { Trash2 } from 'lucide-react-native';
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
  FormSection,
  ScreenLayout,
  TextField,
  appAlert,
} from '../../components';
import { useImagePicker } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import {
  BedsSection,
  ProjectBasicsSection,
  ProjectMediaSection,
  PublishingSection,
} from './components';
import { MAX_GALLERY_PICK, NOT_SAVED } from './data';
import { useProjectForm } from './hooks/useProjectForm';
import { styles } from './styles';

type Props = RootStackScreenProps<'ProjectForm'>;

/** Add / edit an off-plan project (welvorra.com /agent/projects/create & /{id}/edit). */
export function ProjectFormScreen({ navigation, route }: Props) {
  const projectId = route.params?.projectId;
  const { colors } = useAppTheme();
  const form = useProjectForm(projectId);
  const pickImages = useImagePicker();
  const { options, project, setCover, addGallery, save, remove } = form;
  const title = projectId ? 'Edit project' : 'Add project';
  const busy = form.busy !== null;

  const pickCover = useCallback(async () => {
    const [p] = await pickImages(1);
    if (p) {
      setCover(p);
    }
  }, [pickImages, setCover]);

  const pickGallery = useCallback(async () => {
    const picked = await pickImages(MAX_GALLERY_PICK);
    if (picked.length) {
      addGallery(picked);
    }
  }, [addGallery, pickImages]);

  const onSave = useCallback(async () => {
    if (await save()) {
      navigation.goBack();
    }
  }, [navigation, save]);

  const onDelete = useCallback(
    () =>
      appAlert('Delete this project?', form.values.name || undefined, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            if (await remove()) {
              navigation.goBack();
            }
          },
        },
      ]),
    [form.values.name, navigation, remove],
  );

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

  const hasErrors = Object.keys(form.errors).length > 0;

  return (
    <ScreenLayout
      title={title}
      footer={
        <View style={styles.footer}>
          {projectId ? (
            <AppButton
              title={form.busy === 'delete' ? 'Deleting…' : 'Delete project'}
              icon={Trash2}
              variant="outline"
              disabled={busy}
              onPress={onDelete}
              style={styles.footerButton}
            />
          ) : null}
          <AppButton
            title={
              form.busy === 'save'
                ? 'Saving…'
                : projectId
                ? 'Save changes'
                : 'Create'
            }
            disabled={busy}
            onPress={onSave}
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
            This is the project buyers see on New Projects, including the
            featured card when you turn that on.
          </AppText>
          <ProjectBasicsSection
            values={form.values}
            errors={form.errors}
            setField={form.setField}
            options={options}
          />
          <BedsSection
            values={form.values}
            errors={form.errors}
            setField={form.setField}
            options={options}
          />
          <FormSection title="About the project">
            <TextField
              label="Description"
              value={form.values.description}
              onChangeText={t => form.setField('description', t)}
              errorText={form.errors.description}
              multiline
            />
          </FormSection>
          <ProjectMediaSection
            project={project}
            files={form.files}
            removedImageIds={form.removedImageIds}
            errors={form.errors}
            onPickCover={pickCover}
            setCover={setCover}
            onAddGallery={pickGallery}
            onRemoveGalleryPhoto={form.removeGalleryPhoto}
            onToggleRemovedImage={form.toggleRemovedImage}
          />
          <PublishingSection values={form.values} setField={form.setField} />
          {hasErrors ? (
            <AppText variant="caption" color={colors.danger}>
              {form.errors.form ?? NOT_SAVED}
            </AppText>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenLayout>
  );
}
