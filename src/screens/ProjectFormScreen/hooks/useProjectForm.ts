import { useCallback, useEffect, useRef, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import { useAsyncData } from '../../../hooks';
import {
  deleteAgentProjectService,
  fetchProjectFormService,
  saveProjectService,
} from '../../../services/agent.services';
import { getFieldErrors } from '../../../services/webRoutes';
import type {
  PickedPhoto,
  ProjectFormFiles,
  ProjectFormValues,
} from '../../../types';
import {
  EMPTY_FILES,
  EMPTY_PROJECT,
  FIELD_NAMES,
  NOT_SAVED,
  normalizeFieldErrors,
  validateProject,
  type FieldErrors,
} from '../data';

export type SetProjectField = <K extends keyof ProjectFormValues>(
  key: K,
  value: ProjectFormValues[K],
) => void;

/** Loads options (+ the project when editing), saves and deletes it. */
export function useProjectForm(projectId?: string) {
  const { data, loading, error, refresh } = useAsyncData(
    () => fetchProjectFormService(projectId),
    projectId ?? 'new',
    'Could not load the project form.',
  );
  const [values, setValues] = useState<ProjectFormValues>(EMPTY_PROJECT);
  const [files, setFiles] = useState<ProjectFormFiles>(EMPTY_FILES);
  const [removedImageIds, setRemovedImageIds] = useState<string[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [busy, setBusy] = useState<'save' | 'delete' | null>(null);
  const hydrated = useRef(false);

  useEffect(() => {
    if (data?.project && !hydrated.current) {
      hydrated.current = true;
      setValues(data.project.values);
    }
  }, [data]);

  const clearError = useCallback((name: string) => {
    setErrors(prev => {
      if (!prev[name] && !prev.form) {
        return prev;
      }
      const next = { ...prev };
      delete next[name];
      delete next.form;
      return next;
    });
  }, []);

  const setField = useCallback<SetProjectField>(
    (key, value) => {
      setValues(prev => ({ ...prev, [key]: value }));
      clearError(FIELD_NAMES[key]);
    },
    [clearError],
  );

  const setCover = useCallback(
    (cover?: PickedPhoto) => {
      setFiles(prev => ({ ...prev, cover }));
      clearError('cover_image');
    },
    [clearError],
  );

  const addGallery = useCallback(
    (picked: PickedPhoto[]) => {
      setFiles(prev => ({ ...prev, gallery: [...prev.gallery, ...picked] }));
      clearError('gallery');
    },
    [clearError],
  );

  const removeGalleryPhoto = useCallback((uri: string) => {
    setFiles(prev => ({
      ...prev,
      gallery: prev.gallery.filter(p => p.uri !== uri),
    }));
  }, []);

  const toggleRemovedImage = useCallback((id: string) => {
    setRemovedImageIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id],
    );
  }, []);

  /** Returns true when saved. */
  const save = useCallback(async () => {
    const local = validateProject(values);
    if (Object.keys(local).length) {
      setErrors(local);
      showToast(NOT_SAVED, { type: 'error' });
      return false;
    }
    setBusy('save');
    setErrors({});
    try {
      await saveProjectService({
        id: projectId,
        values,
        files,
        removedImageIds,
      });
      showToast(projectId ? 'Project saved.' : 'Project created.', {
        type: 'success',
      });
      return true;
    } catch (e) {
      const fieldErrors = normalizeFieldErrors(getFieldErrors(e));
      if (Object.keys(fieldErrors).length) {
        setErrors(fieldErrors);
        showToast(fieldErrors.form ?? NOT_SAVED, { type: 'error' });
      } else {
        showApiError(e, 'Could not save this project.');
      }
      return false;
    } finally {
      setBusy(null);
    }
  }, [files, projectId, removedImageIds, values]);

  /** Returns true when deleted. */
  const remove = useCallback(async () => {
    if (!projectId) {
      return false;
    }
    setBusy('delete');
    try {
      await deleteAgentProjectService(projectId);
      showToast('Project deleted.', { type: 'success' });
      return true;
    } catch (e) {
      showApiError(e, 'Could not delete this project.');
      return false;
    } finally {
      setBusy(null);
    }
  }, [projectId]);

  return {
    options: data?.options ?? null,
    project: data?.project ?? null,
    loading,
    error,
    retry: refresh,
    values,
    files,
    removedImageIds,
    errors,
    busy,
    setField,
    setCover,
    addGallery,
    removeGalleryPhoto,
    toggleRemovedImage,
    save,
    remove,
  };
}
