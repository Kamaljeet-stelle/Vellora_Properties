import { Bell } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { AppText, MenuGroup, ScreenLayout } from '../../components';
import { useRequireAuth } from '../../hooks';
import type { TabScreenProps } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';
import { useAppTheme } from '../../theme';
import { ProfileCard } from './components';
import {
  buildAccountSection,
  buildProfileSections,
  buildSettingsSection,
} from './data';
import { useProfileActions } from './hooks/useProfileActions';
import { useUnreadNotifications } from './hooks/useUnreadNotifications';
import { styles } from './styles';

type Props = TabScreenProps<'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const { isSignedIn, requireAuth } = useRequireAuth();
  const user = useAppSelector(state => state.auth.user);
  const saved = useAppSelector(state => state.saved);
  const listingsCount = useAppSelector(state => state.listings.items.length);
  const location = useAppSelector(state => state.app.locationPermission);
  const unread = useUnreadNotifications(isSignedIn);
  const { confirmSignOut, openLocationSettings } = useProfileActions();
  const contactSupport = useCallback(
    () => navigation.navigate('ContactSupport'),
    [navigation],
  );
  // Website: deleting needs the password, on the Profile settings page.
  const openDeleteAccount = () =>
    navigation.navigate('EditProfile', { focus: 'delete' });

  const accountSections = useMemo(() => {
    if (!isSignedIn) {
      return [];
    }
    const area = buildAccountSection(
      user?.role,
      user?.roleLabel,
      (to, params) =>
        to === 'SavedTab'
          ? navigation.navigate('Saved', { tab: 'properties' })
          : // Route + params come from the typed ACCOUNT_LINKS table.
            (navigation.navigate as (r: string, p?: object) => void)(to, params),
    );
    const settings = buildSettingsSection({
      openProfile: () => navigation.navigate('EditProfile'),
      openSecurity: () => navigation.navigate('Security'),
    });
    return area ? [area, settings] : [settings];
  }, [isSignedIn, user?.role, user?.roleLabel, navigation]);

  const sections = useMemo(
    () =>
      buildProfileSections(
        {
          savedProperties: saved.propertyIds.length,
          savedSearches: saved.searches.length,
          contacted: saved.contactedIds.length,
          listings: listingsCount,
        },
        location,
        isSignedIn,
        {
          openSavedProperties: () =>
            navigation.navigate('Saved', { tab: 'properties' }),
          openSavedSearches: () =>
            navigation.navigate('Saved', { tab: 'searches' }),
          openContacted: () => navigation.navigate('ContactedProperties'),
          openMyListings: () =>
            requireAuth(() => navigation.navigate('MyListings')),
          openFindAgent: () => navigation.navigate('FindAgent'),
          openNewProjects: () => navigation.navigate('NewProjects'),
          openNotificationSettings: () =>
            navigation.navigate('NotificationSettings'),
          openLocation: openLocationSettings,
          openHelp: () => navigation.navigate('HelpFaq'),
          contactSupport,
          openTerms: () => navigation.navigate('Legal', { kind: 'terms' }),
          openPrivacy: () => navigation.navigate('Legal', { kind: 'privacy' }),
          signOut: confirmSignOut,
          deleteAccount: openDeleteAccount,
        },
      ),
    // openDeleteAccount only closes over `navigation`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      saved,
      listingsCount,
      location,
      isSignedIn,
      navigation,
      requireAuth,
      openLocationSettings,
      contactSupport,
      confirmSignOut,
    ],
  );

  return (
    <ScreenLayout
      title="Profile"
      leading="none"
      headerRight={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            unread ? `Notifications, ${unread} unread` : 'Notifications'
          }
          hitSlop={12}
          onPress={() =>
            requireAuth(() => navigation.navigate('Notifications'))
          }
          style={styles.bell}
        >
          <Bell size={22} color={colors.textPrimary} strokeWidth={1.6} />
          {unread > 0 ? (
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: colors.primary,
                  borderColor: colors.background,
                },
              ]}
            />
          ) : null}
        </Pressable>
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ProfileCard
          user={isSignedIn ? user : null}
          onPress={() => navigation.navigate('EditProfile')}
          onSignIn={() => navigation.navigate('Welcome')}
        />
        {[...accountSections, ...sections].map(section => (
          <View key={section.key} style={styles.section}>
            {section.title ? (
              <AppText variant="cardTitle">{section.title}</AppText>
            ) : null}
            <MenuGroup items={section.items} />
          </View>
        ))}
      </ScrollView>
    </ScreenLayout>
  );
}
