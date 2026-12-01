import { useCallback } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { AppAlertHost, AppToastHost } from '../components';
import { RootNavigator } from '../navigation/RootNavigator';
import { fetchMeService } from '../services/account.services';
import {
  setAccessToken,
  setUnauthorizedHandler,
} from '../services/axiosConfig';
import { persistor, store } from '../store';
import { setAuthUser, signOut } from '../store/slices/authSlice';
import { useAppTheme } from '../theme';

// Expired / revoked token → clear it and sign out (RootNavigator shows Auth).
setUnauthorizedHandler(() => {
  setAccessToken(null).finally(() => store.dispatch(signOut()));
});

export function App() {
  const syncAccessToken = useCallback(async () => {
    const token = store.getState().auth.token;
    await setAccessToken(token);
    if (token) {
      // Restored sign-in: refresh the profile from GET /api/mobile/me.
      // Not awaited so the app opens at once; a 401 signs out via the handler.
      fetchMeService()
        .then(user => user && store.dispatch(setAuthUser(user)))
        .catch(() => {});
    }
  }, []);

  return (
    <Provider store={store}>
      <PersistGate
        loading={null}
        persistor={persistor}
        onBeforeLift={syncAccessToken}
      >
        <GestureHandlerRootView style={styles.root}>
          <SafeAreaProvider>
            <AppStatusBar />
            <RootNavigator />
            <AppAlertHost />
            <AppToastHost />
          </SafeAreaProvider>
        </GestureHandlerRootView>
      </PersistGate>
    </Provider>
  );
}

function AppStatusBar() {
  const { dark } = useAppTheme();
  return (
    <StatusBar
      barStyle={dark ? 'light-content' : 'dark-content'}
      backgroundColor="transparent"
      translucent
    />
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
