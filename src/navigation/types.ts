import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { PropertyFilters } from '../types';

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
  MagicLink: undefined;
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
  EditProfile: undefined;
  NotificationSettings: undefined;
  ContactedProperties: undefined;
  HelpFaq: undefined;
  Legal: { kind: 'terms' | 'privacy' };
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
