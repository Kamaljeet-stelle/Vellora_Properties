import { ChevronDown, type LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './FilterChip.styles';

type FilterChipProps = {
  label: string;
  onPress: () => void;
  /** Outlined maroon when the filter it represents is set. */
  active?: boolean;
  /** Filled maroon "Filters" chip with a count badge. */
  count?: number;
  icon?: LucideIcon;
  dropdown?: boolean;
};

export function FilterChip({
  label,
  onPress,
  active = false,
  count = 0,
  icon: Icon,
  dropdown = true,
}: FilterChipProps) {
  const { colors } = useAppTheme();
  const filled = count > 0;
  const fg = filled
    ? colors.onPrimary
    : active
    ? colors.primary
    : colors.textPrimary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={filled ? `${label}, ${count} active` : label}
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: filled ? colors.primary : colors.surface,
          borderColor: filled || active ? colors.primary : colors.border,
        },
      ]}
    >
      {Icon ? <Icon size={16} color={fg} strokeWidth={1.8} /> : null}
      <AppText variant="label" color={fg}>
        {label}
      </AppText>
      {filled ? (
        <View style={[styles.badge, { backgroundColor: colors.onPrimary }]}>
          <AppText variant="tiny" color={colors.primary}>
            {count}
          </AppText>
        </View>
      ) : null}
      {dropdown ? <ChevronDown size={16} color={fg} /> : null}
    </Pressable>
  );
}
