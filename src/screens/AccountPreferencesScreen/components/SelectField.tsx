import { ChevronDown } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './SelectField.styles';

type SelectFieldProps = {
  label: string;
  value?: string;
  disabled?: boolean;
  onPress: () => void;
};

/** Label + tappable value that opens an option sheet (a web <select>). */
export function SelectField({ label, value, disabled, onPress }: SelectFieldProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value ?? ''}`}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        style={[
          styles.box,
          { backgroundColor: colors.surface, borderColor: colors.border },
          disabled && styles.disabled,
        ]}
      >
        <AppText style={styles.value} numberOfLines={1}>
          {value ?? 'Select'}
        </AppText>
        <ChevronDown size={18} color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}
