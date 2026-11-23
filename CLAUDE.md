# Vellora Properties — project rules

React Native app for Vellora Properties. This project is the reference implementation of the Stellen RN structure below; keep it that way.

Commands: `npm start`, `npm run ios`, `npm run android`, `npx tsc --noEmit`, `npm run lint`, `npm test`. iOS pods: `cd ios && LANG=en_US.UTF-8 pod install` (CocoaPods fails without a UTF-8 locale).

Design source: Figma "Realestate website" mobile prototype (48 frames). Data is mock until the API exists: flip `USE_MOCK_API` in `src/constants/apiConstants.ts`. UI is light-only by design (`FOLLOW_SYSTEM_THEME` in `src/theme/index.ts`).

Reference implementation: `~/Desktop/Stellen Projects/VelloraProperties` (clean) and
`~/Desktop/Stellen Projects/Awebstar-pms` (origin of the pattern). When unsure, copy from VelloraProperties.

## Stack (pin to these versions for new apps)

- React Native 0.86.x, React 19, TypeScript, Node >= 22.11
- Navigation: `@react-navigation/native` + `native-stack` + `bottom-tabs`, `react-native-screens`, `react-native-gesture-handler`
- State: `@reduxjs/toolkit`, `react-redux`, `redux-persist` + `@react-native-async-storage/async-storage`
- HTTP: `axios` (one instance in `services/axiosConfig.ts`)
- Icons: `lucide-react-native` + `react-native-svg`
- Animation: `react-native-reanimated` 4 + `react-native-worklets` (plugin LAST in babel)
- Dev: `babel-plugin-transform-remove-console` in production env

## Creating a new app

1. `npx @react-native-community/cli@latest init <PascalName> --version <rn> --skip-git-init`
2. Install the stack above.
3. Copy `src/` skeleton from VelloraProperties, then rename: app name in `app.json`, `API_STORAGE_KEYS` prefix, `persistConfig.key`, brand colors in `theme/colors.ts`, logo in `assets/images`.
4. Root `App.tsx` is ONE line: `export { App as default } from './src/app/App';`
5. `index.js` imports `react-native-gesture-handler` first.
6. `babel.config.js`: production `transform-remove-console` (keep error/warn), `react-native-worklets/plugin` last.
7. Add the project `CLAUDE.md` (copy from VelloraProperties) and run `npx tsc --noEmit` + `npm run lint`.

## Folder layout (mandatory)

```text
src/
  app/App.tsx                 # Providers only: Redux, PersistGate, SafeArea, GestureHandlerRoot, AppAlertHost, RootNavigator
  navigation/
    RootNavigator.tsx         # NavigationContainer + stacks (see "Navigation patterns")
    AuthStack.tsx             # only for login-gated apps: SignIn, SignUp, ForgotPassword
    AppStack.tsx              # only for login-gated apps: MainTabs + pushed detail screens
    BottomTabs.tsx            # tab screens + lucide icons
    AppTabBar.tsx             # optional custom tab bar matching the design
    types.ts                  # ALL ParamLists + typed screen-prop helpers
  screens/
    <Name>Screen/
      <Name>Screen.tsx        # thin shell: hooks + navigation + compose components
      styles.ts               # screen-level StyleSheet only
      data.ts                 # optional: pure helpers/builders/static lists (no JSX, no React)
      hooks/                  # optional: screen-only hooks (useXxx.ts)
      components/             # optional: screen-only UI
        index.ts
        SomeCard.tsx
        SomeCard.styles.ts
      index.ts                # export { NameScreen } from './NameScreen';
    index.ts                  # barrel of every screen
  components/
    atoms/                    # smallest reusable UI: AppText, AppButton, TextField, Logo, Avatar, Badge, Loader
    molecules/                # combos of atoms: SearchBar, EmptyState, SectionHeader, Card rows
    organisms/                # layouts/large blocks: ScreenLayout, AuthLayout, AppHeader
    common/                   # app-wide hosts: AppAlert (appAlert + AppAlertHost)
    index.ts                  # barrel
  services/
    axiosConfig.ts            # axios instance `network`, token cache, 401 handler, error normalising
    apiError.ts               # getApiErrorMessage(error, fallback)
    <domain>.services.ts      # e.g. auth.services.ts, property.services.ts — one per API domain
    mappers/<domain>Mapper.ts # API DTO -> app type, one per domain
  store/
    index.ts                  # combineReducers + reset-on-signOut + persistReducer + store/persistor
    hooks.ts                  # useAppDispatch / useAppSelector
    slices/<domain>Slice.ts   # authSlice, propertySlice ...
  hooks/                      # shared hooks only (useAppTheme re-export, useResponsiveLayout, useDebounce)
  theme/
    colors.ts                 # brand + lightPalette + darkPalette
    spacing.ts  typography.ts  fonts.ts
    images.ts                 # all require('../assets/images/...') in ONE map
    index.ts                  # useAppTheme(), re-exports
  constants/
    apiConstants.ts           # baseUrl, timeout, endpoint paths, storage keys
    appConstants.ts           # app name, misc constants
  types/                      # domain types: auth.ts, property.ts ... (NOT navigation types)
  utils/                      # pure functions: formatDate, formatCurrency, getInitials, validators
  assets/
    images/  fonts/
```

### Do NOT (mistakes from earlier projects)

- No duplicate navigation folders (`Stacks/` + `navigation/`) and no re-export shim files (`RootStack.tsx` that only re-exports). One `navigation/` folder.
- No grouping folders like `screens/AppScreens/`, `screens/AuthScreens/` containing re-exports. Each screen is its own folder.
- No color files inside `screens/` (`screens/color.ts`). Colors live in `theme/`.
- No `data/mock*.ts` shipped in production paths; mock data goes in a screen's `data.ts` behind a clear name or in `__mocks__`.
- No one-off folders at `components/` root for a single feature (`components/taskMenus`) — feature UI goes in that screen's `components/`.
- No commented-out JSX blocks left in commits.

## Navigation patterns

- **Login-gated app** (nothing usable signed out): `RootNavigator` shows `token ? AppStack : AuthStack`.
- **Guest browsing app** (marketplaces like VelloraProperties): ONE root native stack using `Stack.Group`s — Splash/Onboarding, Auth screens pushed on demand, MainTabs + detail screens, `fullScreenModal` group (gallery), `transparentModal` group (bottom-sheet routes rendered with `SheetScreen`). Gate actions, not screens, with `useRequireAuth()`.
- Pass results back from a sheet with `navigation.popTo('Route', params, { merge: true })`, never callbacks in params.

## Mock-first services

- `constants/apiConstants.ts` exports `USE_MOCK_API`. Every service branches: mock → `mockDelay(data)` from `services/mock/`, else `network.*`. Screens never import `services/mock` directly except for static seed lists.
- Remote placeholder photos live in `theme/images.ts` (`remoteImages`), not inline in screens.

## Implementing a Figma design

1. Capture every frame (prototype viewer: `?node-id=…&scaling=contain`, arrow keys step frames).
2. Put tokens in `theme/` first (colors, font family + `UIAppFonts`, type scale, radius), then shared atoms/molecules, then screens.
3. Bundle fonts in `src/assets/fonts` named by PostScript name; list them in `Info.plist UIAppFonts`, add to the Xcode Resources phase, copy to `android/app/src/main/assets/fonts`.

## Layer rules

```text
Screen -> hooks -> services -> store ; Screen -> components ; everyone -> utils/theme/constants/types
```

- **Screens**: compose; target 150–250 lines. Type props with helpers from `navigation/types.ts`.
- **Components**: UI only. No API calls, no Redux. Props typed, `style` prop accepted, theme tokens for colors.
- **Hooks**: one responsibility each; return data + handlers.
- **Services**: ALL HTTP. `network.get/post` from `axiosConfig`. Return mapped app types, never raw DTOs. Function names end in `Service` (`signInService`).
- **Store**: one slice per domain in `store/slices`. Every slice resets on `signOut` via root reducer. Persist only what must survive restart (whitelist).
- **Errors**: `try { await xService(); dispatch(x()) } catch (e) { appAlert('Title', getApiErrorMessage(e, 'fallback')) }`. Never empty `catch {}` unless intentionally non-blocking.

## Coding rules

- Named exports everywhere (`export function SignInScreen`), except root `App.tsx` default.
- Named React imports (`useState`, `useMemo`) — never `React.useState`.
- `StyleSheet.create` in `styles.ts` / `Component.styles.ts` for screens; small atoms may keep styles at file bottom.
- Theme tokens (`colors`, `spacing`, `typography`) instead of hard-coded hex/numbers.
- Lists: `FlatList`/`SectionList` with `keyExtractor`, `ListEmptyComponent`, memoized `renderItem`. Never `.map()` for scrollable lists. Never `ScrollView` wrapping a `FlatList`.
- Strong types, no `any`. Derive with `useMemo` instead of duplicated state.
- Forms: per-field error text under input + red border, cleared on change.
- Don't show full-screen loader on refresh when data is already visible.
- Don't disable `react-hooks/exhaustive-deps`.
- Prettier: singleQuote, trailingComma all, arrowParens avoid.

## Templates

### Screen
```tsx
// src/screens/PropertyDetailsScreen/PropertyDetailsScreen.tsx
import { View } from 'react-native';
import type { AppStackScreenProps } from '../../navigation/types';
import { ScreenLayout } from '../../components';
import { styles } from './styles';

type Props = AppStackScreenProps<'PropertyDetails'>;

export function PropertyDetailsScreen({ route }: Props) {
  const { propertyId } = route.params;
  return (
    <ScreenLayout title="Property">
      <View style={styles.content} />
    </ScreenLayout>
  );
}
```
Then: add `index.ts`, add to `screens/index.ts`, add route to `navigation/types.ts` + the stack.

### Service
```ts
// src/services/property.services.ts
import { API_ENDPOINTS } from '../constants/apiConstants';
import { network } from './axiosConfig';
import { mapApiProperty, type ApiProperty } from './mappers/propertyMapper';

export async function fetchPropertiesService() {
  const data = (await network.get(API_ENDPOINTS.properties)) as { items: ApiProperty[] };
  return (data?.items ?? []).map(mapApiProperty);
}
```

### Slice
```ts
// src/store/slices/propertySlice.ts — register in store/index.ts appReducer
const propertySlice = createSlice({ name: 'property', initialState, reducers: { setProperties(state, a: PayloadAction<Property[]>) { state.items = a.payload; } } });
export const { setProperties } = propertySlice.actions;
export const propertyReducer = propertySlice.reducer;
```
