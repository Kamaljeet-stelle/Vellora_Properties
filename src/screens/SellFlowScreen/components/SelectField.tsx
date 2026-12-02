import { ChevronDown, type LucideIcon } from 'lucide-react-native';
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { AppText } from '../../../components';
import { radius, useAppTheme } from '../../../theme';

type SelectFieldProps = {
  label: string;
  value?: string;
  placeholder?: string;
  icon?: LucideIcon;
  onPress: () => void;
  errorText?: string;
  style?: StyleProp<ViewStyle>;
};

/** Dropdown-looking field that opens a picker sheet. */
export function SelectField({
  label,
  value,
  placeholder = 'Select',
  icon: Icon,
  onPress,
  errorText,
  style,
}: SelectFieldProps) {
  const { colors } = useAppTheme();
  return (
    <View style={style}>
      <AppText variant="label" style={styles.label}>
        {label}
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value ?? placeholder}`}
        onPress={onPress}
        style={[
          styles.field,
          {
            backgroundColor: colors.surface,
            borderColor: errorText ? colors.danger : colors.border,
          },
        ]}
      >
        {Icon ? (
          <Icon size={20} color={colors.textSecondary} strokeWidth={1.6} />
        ) : null}
        <AppText numberOfLines={1} muted={!value} style={styles.value}>
          {value ?? placeholder}
        </AppText>
        <ChevronDown size={18} color={colors.textPrimary} strokeWidth={1.8} />
      </Pressable>
      {errorText ? (
        <AppText variant="caption" color={colors.danger} style={styles.error}>
          {errorText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: 8 },
  error: { marginTop: 4 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingHorizontal: 14,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  value: { flex: 1 },
});
