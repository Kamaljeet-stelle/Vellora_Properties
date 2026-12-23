import { Apple, Link, Mail, MessageCircle } from 'lucide-react-native';
import { View } from 'react-native';
import { AppText, AuthLayout } from '../../components';
import { SOCIAL_AUTH } from '../../constants/apiConstants';
import { useSocialSignIn } from '../../hooks';
import { isAppleSignInAvailable } from '../../services/socialProviders';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import {
  AuthFooterLink,
  AuthOptionButton,
  HighlightTitle,
  OrDivider,
} from '../../components';
import { styles } from './styles';

type Props = RootStackScreenProps<'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const iconProps = { size: 20, strokeWidth: 1.8 };
  const { signInWith, busy } = useSocialSignIn();
  const showApple = isAppleSignInAvailable();

  return (
    <AuthLayout
      title={<HighlightTitle text="Welcome to " highlight="Welvorra" />}
      footer={
        <AuthFooterLink
          prompt="Need an account?"
          action="Sign Up"
          onPress={() => navigation.navigate('SignUp')}
        />
      }
    >
      <AuthOptionButton
        label="Continue with Email"
        icon={<Mail {...iconProps} color={colors.primary} />}
        onPress={() => navigation.navigate('SignIn')}
      />
      {/* <AuthOptionButton
        label="Continue with Facebook"
        icon={
          <View style={[styles.glyph, { backgroundColor: colors.primary }]}>
            <AppText style={styles.glyphText} color={colors.onPrimary}>
              f
            </AppText>
          </View>
        }
        onPress={() => signInWith('facebook')}
        loading={busy === 'facebook'}
        disabled={busy != null}
      /> */}
      {/* {showApple ? (
        <AuthOptionButton
          label="Continue with Apple"
          icon={<Apple {...iconProps} color={colors.textPrimary} />}
          onPress={() => signInWith('apple')}
          loading={busy === 'apple'}
          disabled={busy != null}
        />
      ) : null} */}
      {/* {SOCIAL_AUTH.whatsappEnabled ? (
        <AuthOptionButton
          label="Continue with Whatsapp"
          icon={<MessageCircle {...iconProps} color={colors.success} />}
          onPress={() => navigation.navigate('WhatsAppLogin')}
          disabled={busy != null}
        />
      ) : null} */}
      <OrDivider />
      <AuthOptionButton
        label="Continue with a one time link"
        icon={<Link {...iconProps} color={colors.primary} />}
        onPress={() => navigation.navigate('MagicLink')}
      />
    </AuthLayout>
  );
}
