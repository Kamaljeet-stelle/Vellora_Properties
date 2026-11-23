import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from '../../types';

type AuthState = {
  user: AuthUser | null;
  token: string | null;
};

const initialState: AuthState = { user: null, token: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>,
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    setAuthUser: (state, action: PayloadAction<AuthUser>) => {
      if (state.token) {
        state.user = action.payload;
      }
    },
    signOut: () => initialState,
  },
});

export const { signIn, signOut, setAuthUser } = authSlice.actions;
export const authReducer = authSlice.reducer;
