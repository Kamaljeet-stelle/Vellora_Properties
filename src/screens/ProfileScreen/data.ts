import {
  BellRing,
  Bookmark,
  Building2,
  CircleHelp,
  ClipboardList,
  FileText,
  Headphones,
  LogOut,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Trash2,
  UserSearch,
} from 'lucide-react-native';
import type { MenuItem } from '../../components';
import type { LocationPermission } from '../../store/slices/appSlice';

export type ProfileSection = { key: string; title?: string; items: MenuItem[] };

export type ProfileCounts = {
  savedProperties: number;
  savedSearches: number;
  contacted: number;
  listings: number;
};

export type ProfileActions = {
  openSavedProperties: () => void;
  openSavedSearches: () => void;
  openContacted: () => void;
  openMyListings: () => void;
  openFindAgent: () => void;
  openNewProjects: () => void;
  openNotificationSettings: () => void;
  openLocation: () => void;
  openHelp: () => void;
  contactSupport: () => void;
  openTerms: () => void;
  openPrivacy: () => void;
  signOut: () => void;
  deleteAccount: () => void;
};

export function buildProfileSections(
  counts: ProfileCounts,
  location: LocationPermission,
  isSignedIn: boolean,
  actions: ProfileActions,
): ProfileSection[] {
  const sections: ProfileSection[] = [
    {
      key: 'activity',
      title: 'Activity',
      items: [
        {
          key: 'saved',
          label: 'Saved properties',
          icon: Bookmark,
          value: String(counts.savedProperties),
          onPress: actions.openSavedProperties,
        },
        {
          key: 'searches',
          label: 'Saved searches',
          icon: Search,
          value: String(counts.savedSearches),
          onPress: actions.openSavedSearches,
        },
        {
          key: 'contacted',
          label: 'Contacted properties',
          icon: PhoneCall,
          value: String(counts.contacted),
          onPress: actions.openContacted,
        },
        {
          key: 'listings',
          label: 'My listings',
          icon: ClipboardList,
          value: String(counts.listings),
          onPress: actions.openMyListings,
        },
      ],
    },
    {
      key: 'explore',
      title: 'Explore',
      items: [
        {
          key: 'agent',
          label: 'Find an agent',
          icon: UserSearch,
          onPress: actions.openFindAgent,
        },
        {
          key: 'projects',
          label: 'New projects',
          icon: Building2,
          onPress: actions.openNewProjects,
        },
      ],
    },
    {
      key: 'settings',
      title: 'Settings',
      items: [
        {
          key: 'notifications',
          label: 'Notification settings',
          icon: BellRing,
          onPress: actions.openNotificationSettings,
        },
        {
          key: 'location',
          label: 'Location',
          icon: MapPin,
          value: location === 'granted' ? 'on' : 'off',
          onPress: actions.openLocation,
        },
      ],
    },
    {
      key: 'support',
      title: 'Support',
      items: [
        {
          key: 'help',
          label: 'Help & FAQs',
          icon: CircleHelp,
          onPress: actions.openHelp,
        },
        {
          key: 'contact',
          label: 'Contact support',
          icon: Headphones,
          onPress: actions.contactSupport,
        },
        {
          key: 'terms',
          label: 'Terms of Use',
          icon: FileText,
          onPress: actions.openTerms,
        },
        {
          key: 'privacy',
          label: 'Privacy Policy',
          icon: ShieldCheck,
          onPress: actions.openPrivacy,
        },
      ],
    },
  ];
  if (isSignedIn) {
    sections.push({
      key: 'account',
      items: [
        {
          key: 'signout',
          label: 'Sign out',
          icon: LogOut,
          chevron: false,
          onPress: actions.signOut,
        },
        {
          key: 'delete',
          label: 'Delete account',
          icon: Trash2,
          danger: true,
          onPress: actions.deleteAccount,
        },
      ],
    });
  }
  return sections;
}
