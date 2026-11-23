import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleSavedProperty } from '../store/slices/savedSlice';

export function useSavedProperties() {
  const dispatch = useAppDispatch();
  const savedIds = useAppSelector(state => state.saved.propertyIds);
  const toggle = useCallback(
    (id: string) => dispatch(toggleSavedProperty(id)),
    [dispatch],
  );
  return { savedIds, toggle };
}
