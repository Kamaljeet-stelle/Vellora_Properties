import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PropertyFilters } from '../../types';

export type SavedSearch = {
  id: string;
  label: string;
  filters: PropertyFilters;
  createdAt: string;
};

type SavedState = {
  propertyIds: string[];
  searches: SavedSearch[];
  contactedIds: string[];
};

const initialState: SavedState = {
  propertyIds: [],
  searches: [],
  contactedIds: [],
};

const savedSlice = createSlice({
  name: 'saved',
  initialState,
  reducers: {
    toggleSavedProperty: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.propertyIds = state.propertyIds.includes(id)
        ? state.propertyIds.filter(x => x !== id)
        : [id, ...state.propertyIds];
    },
    clearSavedProperties: state => {
      state.propertyIds = [];
    },
    addSavedSearch: (state, action: PayloadAction<SavedSearch>) => {
      state.searches = [
        action.payload,
        ...state.searches.filter(s => s.label !== action.payload.label),
      ];
    },
    removeSavedSearch: (state, action: PayloadAction<string>) => {
      state.searches = state.searches.filter(s => s.id !== action.payload);
    },
    clearSavedSearches: state => {
      state.searches = [];
    },
    markContacted: (state, action: PayloadAction<string>) => {
      if (!state.contactedIds.includes(action.payload)) {
        state.contactedIds.unshift(action.payload);
      }
    },
  },
});

export const {
  toggleSavedProperty,
  clearSavedProperties,
  addSavedSearch,
  removeSavedSearch,
  clearSavedSearches,
  markContacted,
} = savedSlice.actions;
export const savedReducer = savedSlice.reducer;
