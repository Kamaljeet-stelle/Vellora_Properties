import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ListingArea, PropertyFilters } from '../types';

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Saved: { tab?: 'properties' | 'searches' } | undefined;
  Sell: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  // Launch & onboarding
  Splash: undefined;
  Onboarding: undefined;
  // Auth (guests can browse; these open on demand)
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  ForgotPassword: { email?: string } | undefined;
  /** token comes from the emailed link: welvorra://login-link?token=… */
  MagicLink: { token?: string } | undefined;
  WhatsAppLogin: undefined;
  // App
  MainTabs: NavigatorScreenParams<TabParamList> | undefined;
  Listings: { filters?: PropertyFilters; title?: string } | undefined;
  Filters: { filters?: PropertyFilters } | undefined;
  MapView: { filters?: PropertyFilters } | undefined;
  PropertyDetails: { propertyId: string };
  Gallery: { propertyId: string; index?: number };
  ContactAgent: { agentId: string; propertyId?: string };
  NewProjects: undefined;
  FindAgent: undefined;
  AgentProfile: { agentId: string };
  SellFlow: undefined;
  SellSuccess: { reference: string };
  MyListings: undefined;
  Notifications: undefined;
  /** focus 'delete' scrolls to the Delete account form. */
  EditProfile: { focus?: 'delete' } | undefined;
  /** Password, two-factor authentication, passkeys (website /settings/security). */
  Security: undefined;
  NotificationSettings: undefined;
  ContactedProperties: undefined;
  HelpFaq: undefined;
  ContactSupport: undefined;
  Legal: { kind: 'terms' | 'privacy' };
  // Buyer account area (welvorra.com /buyer/*)
  BuyerDashboard: undefined;
  BuyerEnquiries: undefined;
  SavedSearchAlerts: undefined;
  AccountPreferences: undefined;
  // Owner account area (welvorra.com /owner/*)
  OwnerDashboard: undefined;
  // Listings, form and leads are shared with agents: area 'agent' = /agent/*.
  OwnerListings: { status?: string; area?: ListingArea } | undefined;
  PropertyForm: { listingId?: string; area?: ListingArea } | undefined;
  OwnerEnquiries: { area?: ListingArea } | undefined;
  AgentRequests: undefined;
  // Agent account area (welvorra.com /agent/*)
  AgentDashboard: undefined;
  AgentProjects: undefined;
  ProjectForm: { projectId?: string } | undefined;
  AgentPerformance: undefined;
  AgentAccountProfile: undefined;
  PropertyUnavailable: undefined;
  NotFound: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
