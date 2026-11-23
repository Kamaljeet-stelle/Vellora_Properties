import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type LocationPermission = 'unknown' | 'granted' | 'denied';
export type NotificationPrefs = {
  newMatches: boolean;
  priceDrops: boolean;
  agentReplies: boolean;
  marketNews: boolean;
};

type AppState = {
  hasOnboarded: boolean;
  locationPermission: LocationPermission;
  recentSearches: string[];
  notificationPrefs: NotificationPrefs;
  readNotificationIds: string[];
};

const initialState: AppState = {
  hasOnboarded: false,
  locationPermission: 'unknown',
  recentSearches: [],
  notificationPrefs: {
    newMatches: true,
    priceDrops: true,
    agentReplies: true,
    marketNews: false,
  },
  readNotificationIds: [],
};

/** Device-level state: survives sign-out (not reset by the root reducer). */
const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    completeOnboarding: state => {
      state.hasOnboarded = true;
    },
    setLocationPermission: (
      state,
      action: PayloadAction<LocationPermission>,
    ) => {
      state.locationPermission = action.payload;
    },
    addRecentSearch: (state, action: PayloadAction<string>) => {
      const term = action.payload.trim();
      if (term) {
        state.recentSearches = [
          term,
          ...state.recentSearches.filter(s => s !== term),
        ].slice(0, 5);
      }
    },
    setNotificationPref: (
      state,
      action: PayloadAction<{ key: keyof NotificationPrefs; value: boolean }>,
    ) => {
      state.notificationPrefs[action.payload.key] = action.payload.value;
    },
    markNotificationsRead: (state, action: PayloadAction<string[]>) => {
      state.readNotificationIds = Array.from(
        new Set([...state.readNotificationIds, ...action.payload]),
      );
    },
  },
});

export const {
  completeOnboarding,
  setLocationPermission,
  addRecentSearch,
  setNotificationPref,
  markNotificationsRead,
} = appSlice.actions;
export const appReducer = appSlice.reducer;
