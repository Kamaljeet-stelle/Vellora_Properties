import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { AppButton, AppText } from '../../../components';
import type { AuthUser } from '../../../types';
import { colors as brand, radius, remoteImages, spacing } from '../../../theme';
import { getInitials } from '../../../utils';

type ProfileCardProps = {
  user: AuthUser | null;
  onPress: () => void;
  onSignIn: () => void;
};

/** Maroon header card with faded skyline: user details, or a sign-in prompt for guests. */
export function ProfileCard({ user, onPress, onSignIn }: ProfileCardProps) {
  const body = user ? (
    <View style={styles.row}>
      <View style={styles.avatar}>
        <AppText variant="sectionTitle" color={brand.primary}>
          {getInitials(user.name || user.email)}
        </AppText>
      </View>
      <View style={styles.text}>
        <AppText variant="tiny" color={brand.sand}>
          Welcome back,
        </AppText>
        <AppText variant="cardTitle" color={brand.white} numberOfLines={1}>
          {user.name}
        </AppText>
        <AppText variant="caption" color={brand.white} numberOfLines={1}>
          {user.email}
        </AppText>
      </View>
      {user.role ? (
        // Website header badge: BUYER / OWNER.
        <View style={styles.roleBadge}>
          <AppText variant="tiny" color={brand.primary}>
            {(user.roleLabel ?? user.role).toUpperCase()}
          </AppText>
        </View>
      ) : null}
    </View>
  ) : (
    <View style={styles.guest}>
      <AppText variant="cardTitle" color={brand.white}>
        Welcome to Welvorra
      </AppText>
      <AppText variant="caption" color={brand.white}>
        Sign in to save properties and list your own
      </AppText>
      <AppButton
        title="Sign in"
        variant="secondary"
        size="sm"
        fullWidth={false}
        onPress={onSignIn}
        style={styles.signIn}
      />
    </View>
  );

  return (
    <Pressable
      accessibilityRole={user ? 'button' : undefined}
      accessibilityLabel={user ? 'Edit profile' : undefined}
      disabled={!user}
      onPress={onPress}
    >
      <ImageBackground
        source={{ uri: remoteImages.splash }}
        style={styles.card}
        imageStyle={styles.image}
      >
        {body}
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: brand.primary,
    borderRadius: radius.md,
    overflow: 'hidden',
    padding: spacing.md,
    minHeight: 80,
    justifyContent: 'center',
  },
  image: { opacity: 0.12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: brand.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, gap: 2 },
  roleBadge: {
    alignSelf: 'flex-start',
    backgroundColor: brand.white,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  guest: { gap: 4 },
  signIn: { marginTop: spacing.xs },
});
