import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MyListing } from '../../types';

type ListingsState = { items: MyListing[] };

const initialState: ListingsState = { items: [] };

const listingsSlice = createSlice({
  name: 'listings',
  initialState,
  reducers: {
    setMyListings: (state, action: PayloadAction<MyListing[]>) => {
      state.items = action.payload;
    },
    addMyListing: (state, action: PayloadAction<MyListing>) => {
      state.items = [action.payload, ...state.items];
    },
    removeMyListing: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(l => l.id !== action.payload);
    },
  },
});

export const { setMyListings, addMyListing, removeMyListing } =
  listingsSlice.actions;
export const listingsReducer = listingsSlice.reducer;
