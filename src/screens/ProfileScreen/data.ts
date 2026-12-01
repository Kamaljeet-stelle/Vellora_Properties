import {
  BadgeCheck,
  Bell,
  BellRing,
  Bookmark,
  Building2,
  ChartColumn,
  CircleHelp,
  ClipboardList,
  FileText,
  Handshake,
  Headphones,
  House,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  MapPin,
  MessageSquare,
  PhoneCall,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UserRound,
  UserSearch,
} from 'lucide-react-native';
import type { MenuItem } from '../../components';
import type { RootStackParamList } from '../../navigation/types';
import type { LocationPermission } from '../../store/slices/appSlice';
import type { UserRole } from '../../types';

export type ProfileSection = { key: string; title?: string; items: MenuItem[] };

type AccountLink = {
  key: string;
  label: string;
  icon: MenuItem['icon'];
  /** A root-stack route, or 'SavedTab' for the Saved tab. */
  to: keyof RootStackParamList | 'SavedTab';
  /** Route params, e.g. { area: 'agent' } for screens shared with owners. */
  params?: object;
};

const AGENT = { area: 'agent' } as const;

/** Same menu as welvorra.com's account sidebar for each role. */
const ACCOUNT_LINKS: Partial<Record<UserRole, AccountLink[]>> = {
  buyer: [
    { key: 'dash', label: 'Dashboard', icon: LayoutDashboard, to: 'BuyerDashboard' },
    { key: 'fav', label: 'Saved properties', icon: Bookmark, to: 'SavedTab' },
    { key: 'searches', label: 'Saved searches', icon: Search, to: 'SavedSearchAlerts' },
    { key: 'enq', label: 'My enquiries', icon: MessageSquare, to: 'BuyerEnquiries' },
    { key: 'alerts', label: 'Alerts', icon: Bell, to: 'Notifications' },
    { key: 'prefs', label: 'Preferences', icon: SlidersHorizontal, to: 'AccountPreferences' },
  ],
  owner: [
    { key: 'dash', label: 'Dashboard', icon: LayoutDashboard, to: 'OwnerDashboard' },
    { key: 'props', label: 'My properties', icon: House, to: 'OwnerListings' },
    { key: 'add', label: 'Add property', icon: Plus, to: 'PropertyForm' },
    { key: 'enq', label: 'Enquiries', icon: MessageSquare, to: 'OwnerEnquiries' },
    { key: 'agent', label: 'Sell with an agent', icon: Handshake, to: 'AgentRequests' },
    { key: 'alerts', label: 'Alerts', icon: Bell, to: 'Notifications' },
  ],
  agent: [
    { key: 'dash', label: 'Dashboard', icon: LayoutDashboard, to: 'AgentDashboard' },
    { key: 'listings', label: 'My listings', icon: House, to: 'OwnerListings', params: AGENT },
    { key: 'add', label: 'Add listing', icon: Plus, to: 'PropertyForm', params: AGENT },
    { key: 'projects', label: 'My projects', icon: Building2, to: 'AgentProjects' },
    { key: 'addProject', label: 'Add project', icon: Plus, to: 'ProjectForm' },
    { key: 'leads', label: 'Leads', icon: MessageSquare, to: 'OwnerEnquiries', params: AGENT },
    { key: 'perf', label: 'Performance', icon: ChartColumn, to: 'AgentPerformance' },
    { key: 'profile', label: 'Agent profile', icon: BadgeCheck, to: 'AgentAccountProfile' },
    { key: 'alerts', label: 'Alerts', icon: Bell, to: 'Notifications' },
  ],
};

/** The role's account menu, or null for guests / roles without one. */
export function buildAccountSection(
  role: UserRole | undefined,
  roleLabel: string | undefined,
  open: (to: AccountLink['to'], params?: object) => void,
): ProfileSection | null {
  const links = role ? ACCOUNT_LINKS[role] : undefined;
  if (!links) {
    return null;
  }
  return {
    key: 'account-area',
    title: `${roleLabel ?? role} account`,
    items: links.map(l => ({
      key: l.key,
      label: l.label,
      icon: l.icon,
      onPress: () => open(l.to, l.params),
    })),
  };
}

/** Website sidebar "SETTINGS": Profile and Security (signed-in users). */
export function buildSettingsSection(actions: {
  openProfile: () => void;
  openSecurity: () => void;
}): ProfileSection {
  return {
    key: 'account-settings',
    title: 'Account settings',
    items: [
      {
        key: 'profile',
        label: 'Profile',
        icon: UserRound,
        onPress: actions.openProfile,
      },
      {
        key: 'security',
        label: 'Security',
        icon: LockKeyhole,
        onPress: actions.openSecurity,
      },
    ],
  };
}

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
