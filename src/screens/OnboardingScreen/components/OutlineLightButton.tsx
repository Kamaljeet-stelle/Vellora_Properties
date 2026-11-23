import { Pressable } from 'react-native';
import { AppText } from '../../../components';
import { colors as brand } from '../../../theme';
import { styles } from './OutlineLightButton.styles';

type OutlineLightButtonProps = { title: string; onPress: () => void };

/** White-outlined button for dark photo backgrounds. */
export function OutlineLightButton({
  title,
  onPress,
}: OutlineLightButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <AppText variant="bodyMedium" color={brand.white}>
        {title}
      </AppText>
    </Pressable>
  );
}
