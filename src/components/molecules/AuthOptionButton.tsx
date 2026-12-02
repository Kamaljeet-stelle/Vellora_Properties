import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable } from 'react-native';
import { AppText } from '../atoms';
import { useAppTheme } from '../../theme';
import { styles } from './AuthOptionButton.styles';

type AuthOptionButtonProps = {
  label: string;
  icon: ReactNode;
  onPress: () => void;
  /** Spinner in place of the icon while this option is signing in. */
  loading?: boolean;
  disabled?: boolean;
};

/** White bordered "Continue with ..." row with a leading brand icon. */
export function AuthOptionButton({
  label,
  icon,
  onPress,
  loading = false,
  disabled = false,
}: AuthOptionButtonProps) {
  const { colors } = useAppTheme();
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      onPress={onPress}
      disabled={inactive}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && { backgroundColor: colors.surfaceMuted },
        disabled && !loading && styles.disabled,
      ]}
    >
      {loading ? <ActivityIndicator color={colors.primary} /> : icon}
      <AppText>{label}</AppText>
    </Pressable>
  );
}
