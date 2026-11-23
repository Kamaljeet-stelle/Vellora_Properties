import type { LucideIcon } from 'lucide-react-native';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors as brand, radius, useAppTheme } from '../../theme';
import { AppText } from './AppText';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'light'
  | 'ghost'
  | 'whatsapp';

type AppButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  icon?: LucideIcon;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
}: AppButtonProps) {
  const { colors } = useAppTheme();
  const isDisabled = disabled || loading;

  const palette: Record<
    ButtonVariant,
    { bg: string; fg: string; border?: string }
  > = {
    primary: { bg: colors.primary, fg: colors.onPrimary },
    secondary: { bg: colors.primarySoft, fg: colors.primary },
    outline: { bg: 'transparent', fg: colors.primary, border: colors.primary },
    light: {
      bg: colors.surface,
      fg: colors.textPrimary,
      border: colors.border,
    },
    ghost: { bg: 'transparent', fg: colors.primary },
    whatsapp: {
      bg: colors.successSoft,
      fg: colors.success,
      border: colors.success,
    },
  };
  const { bg, fg, border } = palette[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        size === 'sm' ? styles.sm : styles.md,
        fullWidth ? styles.full : styles.auto,
        { backgroundColor: bg },
        border ? { borderColor: border, borderWidth: 1 } : null,
        (pressed || isDisabled) && styles.dim,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.content}>
          {Icon ? (
            <Icon size={size === 'sm' ? 16 : 18} color={fg} strokeWidth={1.8} />
          ) : null}
          <AppText
            variant={size === 'sm' ? 'label' : 'bodyMedium'}
            color={fg}
            numberOfLines={1}
          >
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  md: { minHeight: 50 },
  sm: { minHeight: 38, paddingHorizontal: 12 },
  full: { alignSelf: 'stretch' },
  auto: { alignSelf: 'flex-start' },
  content: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dim: { opacity: 0.7 },
});

export const buttonShadow = {
  shadowColor: brand.primaryDark,
  shadowOpacity: 0.18,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};
