import { useCallback, useEffect, useRef, useState } from 'react';
import { showApiError } from '../../../components';
import { fetchMyListingsService } from '../../../services/listing.services';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  removeMyListing,
  setMyListings,
} from '../../../store/slices/listingsSlice';
import { mergeListings } from '../data';

/** Listings from the store; fetched once from the API when the store is empty. */
export function useMyListings() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.listings.items);
  const [loading, setLoading] = useState(items.length === 0);
  const [shouldLoad] = useState(items.length === 0);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  useEffect(() => {
    if (!shouldLoad) {
      return;
    }
    let active = true;
    fetchMyListingsService()
      .then(fetched => {
        if (active) {
          dispatch(setMyListings(mergeListings(itemsRef.current, fetched)));
        }
      })
      .catch(e =>
        showApiError(e, 'Please try again.', 'Unable to load listings'),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [dispatch, shouldLoad]);

  const remove = useCallback(
    (id: string) => dispatch(removeMyListing(id)),
    [dispatch],
  );

  return { items, loading, remove };
}
