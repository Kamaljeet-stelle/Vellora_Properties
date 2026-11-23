import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  combineReducers,
  configureStore,
  type UnknownAction,
} from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist';
import { PERSIST_KEY } from '../constants/appConstants';
import { appReducer } from './slices/appSlice';
import { authReducer, signOut } from './slices/authSlice';
import { listingsReducer } from './slices/listingsSlice';
import { savedReducer } from './slices/savedSlice';

const rootReducerBase = combineReducers({
  app: appReducer,
  auth: authReducer,
  saved: savedReducer,
  listings: listingsReducer,
});

type State = ReturnType<typeof rootReducerBase>;

/** Sign-out clears user data but keeps device-level `app` state (onboarding etc.). */
const rootReducer = (state: State | undefined, action: UnknownAction) =>
  rootReducerBase(
    signOut.match(action) && state ? ({ app: state.app } as State) : state,
    action,
  );

const persistedReducer = persistReducer(
  {
    key: PERSIST_KEY,
    storage: AsyncStorage,
    whitelist: ['app', 'auth', 'saved', 'listings'],
    throttle: 1000,
  },
  rootReducer,
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
