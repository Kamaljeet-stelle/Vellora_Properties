import {
  createNavigationContainerRef,
  DefaultTheme,
  NavigationContainer,
  type Theme as NavTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useMemo } from 'react';
import { Linking } from 'react-native';
import * as Screens from '../screens';
import { useAppTheme } from '../theme';
import { getLoginLinkToken } from '../utils';
import { BottomTabs } from './BottomTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationRef = createNavigationContainerRef<RootStackParamList>();

/** An emailed login link opens the MagicLink screen, which signs in. */
function openLoginLink(url: string | null) {
  const token = getLoginLinkToken(url);
  if (token && navigationRef.isReady()) {
    navigationRef.navigate('MagicLink', { token });
  }
}

function openInitialLoginLink() {
  Linking.getInitialURL().then(openLoginLink);
}

/**
 * Single root stack. Guests can browse (the design lets users "Skip"), so auth
 * screens are pushed on demand instead of gating the whole app.
 */
export function RootNavigator() {
  const theme = useAppTheme();
  const navTheme = useMemo<NavTheme>(
    () => ({
      ...DefaultTheme,
      colors: {
        ...DefaultTheme.colors,
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.textPrimary,
        border: theme.colors.border,
      },
    }),
    [theme],
  );

  useEffect(() => {
    const subscription = Linking.addEventListener('url', ({ url }) =>
      openLoginLink(url),
    );
    return () => subscription.remove();
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={navTheme}
      onReady={openInitialLoginLink}
    >
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Group screenOptions={{ animation: 'fade' }}>
          <Stack.Screen name="Splash" component={Screens.SplashScreen} />
          <Stack.Screen
            name="Onboarding"
            component={Screens.OnboardingScreen}
          />
        </Stack.Group>

        <Stack.Group>
          <Stack.Screen name="Welcome" component={Screens.WelcomeScreen} />
          <Stack.Screen name="SignIn" component={Screens.SignInScreen} />
          <Stack.Screen name="SignUp" component={Screens.SignUpScreen} />
          <Stack.Screen
            name="ForgotPassword"
            component={Screens.ForgotPasswordScreen}
          />
          <Stack.Screen name="MagicLink" component={Screens.MagicLinkScreen} />
          <Stack.Screen
            name="WhatsAppLogin"
            component={Screens.WhatsAppLoginScreen}
          />
        </Stack.Group>

        <Stack.Group>
          <Stack.Screen
            name="MainTabs"
            component={BottomTabs}
            options={{ animation: 'fade' }}
          />
          <Stack.Screen name="Listings" component={Screens.ListingsScreen} />
          <Stack.Screen name="MapView" component={Screens.MapViewScreen} />
          <Stack.Screen
            name="PropertyDetails"
            component={Screens.PropertyDetailsScreen}
          />
          <Stack.Screen
            name="NewProjects"
            component={Screens.NewProjectsScreen}
          />
          <Stack.Screen name="FindAgent" component={Screens.FindAgentScreen} />
          <Stack.Screen
            name="AgentProfile"
            component={Screens.AgentProfileScreen}
          />
          <Stack.Screen name="SellFlow" component={Screens.SellFlowScreen} />
          <Stack.Screen
            name="SellSuccess"
            component={Screens.SellSuccessScreen}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="MyListings"
            component={Screens.MyListingsScreen}
          />
          <Stack.Screen
            name="Notifications"
            component={Screens.NotificationsScreen}
          />
          <Stack.Screen
            name="EditProfile"
            component={Screens.EditProfileScreen}
          />
          <Stack.Screen name="Security" component={Screens.SecurityScreen} />
          <Stack.Screen
            name="NotificationSettings"
            component={Screens.NotificationSettingsScreen}
          />
          <Stack.Screen
            name="ContactedProperties"
            component={Screens.ContactedPropertiesScreen}
          />
          <Stack.Screen name="HelpFaq" component={Screens.HelpFaqScreen} />
          <Stack.Screen
            name="ContactSupport"
            component={Screens.ContactSupportScreen}
          />
          {/* Buyer account area */}
          <Stack.Screen
            name="BuyerDashboard"
            component={Screens.BuyerDashboardScreen}
          />
          <Stack.Screen
            name="BuyerEnquiries"
            component={Screens.BuyerEnquiriesScreen}
          />
          <Stack.Screen
            name="SavedSearchAlerts"
            component={Screens.SavedSearchAlertsScreen}
          />
          <Stack.Screen
            name="AccountPreferences"
            component={Screens.AccountPreferencesScreen}
          />
          {/* Owner account area */}
          <Stack.Screen
            name="OwnerDashboard"
            component={Screens.OwnerDashboardScreen}
          />
          <Stack.Screen
            name="OwnerListings"
            component={Screens.OwnerListingsScreen}
          />
          <Stack.Screen
            name="PropertyForm"
            component={Screens.PropertyFormScreen}
          />
          <Stack.Screen
            name="OwnerEnquiries"
            component={Screens.OwnerEnquiriesScreen}
          />
          <Stack.Screen
            name="AgentRequests"
            component={Screens.AgentRequestsScreen}
          />
          {/* Agent account area */}
          <Stack.Screen
            name="AgentDashboard"
            component={Screens.AgentDashboardScreen}
          />
          <Stack.Screen
            name="AgentProjects"
            component={Screens.AgentProjectsScreen}
          />
          <Stack.Screen
            name="ProjectForm"
            component={Screens.ProjectFormScreen}
          />
          <Stack.Screen
            name="AgentPerformance"
            component={Screens.AgentPerformanceScreen}
          />
          <Stack.Screen
            name="AgentAccountProfile"
            component={Screens.AgentAccountProfileScreen}
          />
          <Stack.Screen name="Legal" component={Screens.LegalScreen} />
          <Stack.Screen
            name="PropertyUnavailable"
            component={Screens.PropertyUnavailableScreen}
          />
          <Stack.Screen name="NotFound" component={Screens.NotFoundScreen} />
        </Stack.Group>

        <Stack.Group
          screenOptions={{ presentation: 'fullScreenModal', animation: 'fade' }}
        >
          <Stack.Screen name="Gallery" component={Screens.GalleryScreen} />
        </Stack.Group>

        <Stack.Group
          screenOptions={{
            presentation: 'transparentModal',
            animation: 'slide_from_bottom',
          }}
        >
          <Stack.Screen name="Filters" component={Screens.FiltersScreen} />
          <Stack.Screen
            name="ContactAgent"
            component={Screens.ContactAgentScreen}
          />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
