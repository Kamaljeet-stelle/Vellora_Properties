import { useCallback, useEffect, useRef, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import { useAsyncData } from '../../../hooks';
import {
  fetchListingFormService,
  getFieldErrors,
  saveListingService,
} from '../../../services/owner.services';
import type {
  ListingArea,
  ListingFormPhotos,
  ListingFormValues,
  PickedPhoto,
} from '../../../types';
import {
  EMPTY_PHOTOS,
  EMPTY_VALUES,
  FIELD_NAMES,
  normalizeFieldErrors,
  validateListing,
  type FieldErrors,
} from '../data';

export type SetListingField = <K extends keyof ListingFormValues>(
  key: K,
  value: ListingFormValues[K],
) => void;

const FIX_FIELDS = 'Please fix the highlighted fields.';

/** Loads options (+ the listing when editing) and saves the Add/Edit form. */
export function useListingForm(
  listingId?: string,
  area: ListingArea = 'owner',
) {
  const { data, loading, error, refresh } = useAsyncData(
    () => fetchListingFormService(listingId, area),
    `${area}|${listingId ?? 'new'}`,
    'Could not load the property form.',
  );
  const [values, setValues] = useState<ListingFormValues>(EMPTY_VALUES);
  const [photos, setPhotos] = useState<ListingFormPhotos>(EMPTY_PHOTOS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState<'draft' | 'review' | null>(null);
  const hydrated = useRef(false);

  useEffect(() => {
    if (data?.listing && !hydrated.current) {
      hydrated.current = true;
      setValues(data.listing.values);
    }
  }, [data]);

  const clearError = useCallback((...names: string[]) => {
    setErrors(prev => {
      if (!names.some(n => prev[n]) && !prev.form) {
        return prev;
      }
      const next = { ...prev };
      names.forEach(n => delete next[n]);
      delete next.form;
      return next;
    });
  }, []);

  const setField = useCallback<SetListingField>(
    (key, value) => {
      setValues(prev => ({ ...prev, [key]: value }));
      clearError(FIELD_NAMES[key]);
    },
    [clearError],
  );

  const setCover = useCallback(
    (cover?: PickedPhoto) => {
      setPhotos(prev => ({ ...prev, cover }));
      clearError('cover_image');
    },
    [clearError],
  );

  const setFloorPlan = useCallback(
    (floorPlan?: PickedPhoto) => {
      setPhotos(prev => ({ ...prev, floorPlan }));
      clearError('floor_plan');
    },
    [clearError],
  );

  const addGallery = useCallback(
    (picked: PickedPhoto[]) => {
      setPhotos(prev => ({ ...prev, gallery: [...prev.gallery, ...picked] }));
      clearError('gallery');
    },
    [clearError],
  );

  const removeGalleryPhoto = useCallback((uri: string) => {
    setPhotos(prev => ({
      ...prev,
      gallery: prev.gallery.filter(p => p.uri !== uri),
    }));
  }, []);

  const toggleRemovedImage = useCallback((id: string) => {
    setPhotos(prev => ({
      ...prev,
      removedImageIds: prev.removedImageIds.includes(id)
        ? prev.removedImageIds.filter(i => i !== id)
        : [...prev.removedImageIds, id],
    }));
  }, []);

  /** Returns true when saved. */
  const save = useCallback(
    async (submitForReview: boolean) => {
      const local = validateListing(values);
      if (Object.keys(local).length) {
        setErrors(local);
        showToast(FIX_FIELDS, { type: 'error' });
        return false;
      }
      setSaving(submitForReview ? 'review' : 'draft');
      setErrors({});
      try {
        await saveListingService({
          area,
          id: listingId,
          values,
          photos,
          submitForReview,
        });
        showToast(
          submitForReview ? 'Sent for review.' : 'Draft saved.',
          { type: 'success' },
        );
        return true;
      } catch (e) {
        const fieldErrors = normalizeFieldErrors(getFieldErrors(e));
        if (Object.keys(fieldErrors).length) {
          setErrors(fieldErrors);
          showToast(fieldErrors.form ?? FIX_FIELDS, { type: 'error' });
        } else {
          showApiError(e, 'Could not save this property.');
        }
        return false;
      } finally {
        setSaving(null);
      }
    },
    [area, listingId, photos, values],
  );

  return {
    options: data?.options ?? null,
    listing: data?.listing ?? null,
    loading,
    error,
    retry: refresh,
    values,
    photos,
    errors,
    saving,
    setField,
    setCover,
    setFloorPlan,
    addGallery,
    removeGalleryPhoto,
    toggleRemovedImage,
    save,
  };
}
