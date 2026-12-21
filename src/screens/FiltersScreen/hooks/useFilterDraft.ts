import { useCallback, useMemo, useState } from 'react';
import type {
  CompletionStatus,
  Furnishing,
  PropertyCategory,
  PropertyFilters,
  PropertyType,
} from '../../../types';
import { parseNumber, toggleValue, typesForCategory } from '../data';

/** Local editable copy of the filters plus one handler per control. */
export function useFilterDraft(initial: PropertyFilters) {
  const [draft, setDraft] = useState<PropertyFilters>(initial);

  const setCategory = useCallback((category: PropertyCategory | 'all') => {
    setDraft(d => {
      const allowed = typesForCategory(category);
      return {
        ...d,
        category,
        propertyTypes: d.propertyTypes?.filter(t => allowed.includes(t)),
      };
    });
  }, []);

  const toggleType = useCallback((type: PropertyType) => {
    setDraft(d => ({
      ...d,
      propertyTypes: toggleValue(d.propertyTypes, type),
    }));
  }, []);

  const setMinPrice = useCallback((minPrice?: number) => {
    setDraft(d => ({
      ...d,
      minPrice,
      maxPrice:
        minPrice != null && d.maxPrice != null && d.maxPrice < minPrice
          ? undefined
          : d.maxPrice,
    }));
  }, []);

  const setMaxPrice = useCallback((maxPrice?: number) => {
    setDraft(d => ({
      ...d,
      maxPrice,
      minPrice:
        maxPrice != null && d.minPrice != null && d.minPrice > maxPrice
          ? undefined
          : d.minPrice,
    }));
  }, []);

  const toggleBedroom = useCallback((value: number) => {
    setDraft(d => ({ ...d, bedrooms: toggleValue(d.bedrooms, value) }));
  }, []);

  const toggleBathroom = useCallback((value: number) => {
    setDraft(d => ({ ...d, bathrooms: toggleValue(d.bathrooms, value) }));
  }, []);

  const setMinArea = useCallback((text: string) => {
    setDraft(d => ({ ...d, minArea: parseNumber(text) }));
  }, []);

  const setMaxArea = useCallback((text: string) => {
    setDraft(d => ({ ...d, maxArea: parseNumber(text) }));
  }, []);

  const setCompletion = useCallback((completion: CompletionStatus | 'all') => {
    setDraft(d => ({ ...d, completion }));
  }, []);

  const setFurnishing = useCallback((furnishing: Furnishing | 'any') => {
    setDraft(d => ({ ...d, furnishing }));
  }, []);

  const toggleAmenity = useCallback((amenity: string) => {
    setDraft(d => ({ ...d, amenities: toggleValue(d.amenities, amenity) }));
  }, []);

  const setKeywords = useCallback((keywords: string) => {
    setDraft(d => ({ ...d, keywords }));
  }, []);

  const setVerifiedOnly = useCallback((verifiedOnly: boolean) => {
    setDraft(d => ({ ...d, verifiedOnly }));
  }, []);

  /** Clears every filter but keeps the searched location. */
  const reset = useCallback(
    () => setDraft({ query: initial.query, near: initial.near }),
    [initial.query, initial.near],
  );

  const actions = useMemo(
    () => ({
      setCategory,
      toggleType,
      setMinPrice,
      setMaxPrice,
      toggleBedroom,
      toggleBathroom,
      setMinArea,
      setMaxArea,
      setCompletion,
      setFurnishing,
      toggleAmenity,
      setKeywords,
      setVerifiedOnly,
      reset,
    }),
    [
      setCategory,
      toggleType,
      setMinPrice,
      setMaxPrice,
      toggleBedroom,
      toggleBathroom,
      setMinArea,
      setMaxArea,
      setCompletion,
      setFurnishing,
      toggleAmenity,
      setKeywords,
      setVerifiedOnly,
      reset,
    ],
  );

  return { draft, ...actions };
}
