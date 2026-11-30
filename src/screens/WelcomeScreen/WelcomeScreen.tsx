import { Apple, Link, Mail, MessageCircle } from 'lucide-react-native';
import { View } from 'react-native';
import { AppText, AuthLayout, appAlert } from '../../components';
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

const comingSoon = (provider: string) => () =>
  appAlert(
    'Coming soon',
    `Sign in with ${provider} will be available shortly.`,
  );

export function WelcomeScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const iconProps = { size: 20, strokeWidth: 1.8 };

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
      <AuthOptionButton
        label="Continue with Facebook"
        icon={
          <View style={[styles.glyph, { backgroundColor: colors.primary }]}>
            <AppText style={styles.glyphText} color={colors.onPrimary}>
              f
            </AppText>
          </View>
        }
        onPress={comingSoon('Facebook')}
      />
      <AuthOptionButton
        label="Continue with Apple"
        icon={<Apple {...iconProps} color={colors.textPrimary} />}
        onPress={comingSoon('Apple')}
      />
      <AuthOptionButton
        label="Continue with Whatsapp"
        icon={<MessageCircle {...iconProps} color={colors.success} />}
        onPress={comingSoon('WhatsApp')}
      />
      <OrDivider />
      <AuthOptionButton
        label="Continue with a one time link"
        icon={<Link {...iconProps} color={colors.primary} />}
        onPress={() => navigation.navigate('MagicLink')}
      />
    </AuthLayout>
  );
}
