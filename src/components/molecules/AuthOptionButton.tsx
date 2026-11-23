import type { ReactNode } from 'react';
import { Pressable } from 'react-native';
import { AppText } from '../atoms';
import { useAppTheme } from '../../theme';
import { styles } from './AuthOptionButton.styles';

type AuthOptionButtonProps = {
  label: string;
  icon: ReactNode;
  onPress: () => void;
};

/** White bordered "Continue with ..." row with a leading brand icon. */
export function AuthOptionButton({
  label,
  icon,
  onPress,
}: AuthOptionButtonProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && { backgroundColor: colors.surfaceMuted },
      ]}
    >
      {icon}
      <AppText>{label}</AppText>
    </Pressable>
  );
}
