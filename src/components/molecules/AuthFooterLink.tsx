import { AppText } from '../atoms';
import { fonts, useAppTheme } from '../../theme';

type AuthFooterLinkProps = {
  prompt: string;
  action: string;
  onPress: () => void;
};

/** "Need an account? Sign Up" footer line. */
export function AuthFooterLink({
  prompt,
  action,
  onPress,
}: AuthFooterLinkProps) {
  const { colors } = useAppTheme();
  return (
    <AppText center>
      {prompt}{' '}
      <AppText
        accessibilityRole="link"
        color={colors.primary}
        style={{ fontFamily: fonts.semibold }}
        onPress={onPress}
        suppressHighlighting
      >
        {action}
      </AppText>
    </AppText>
  );
}
