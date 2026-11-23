import { Search, SlidersHorizontal } from 'lucide-react-native';
import {
  Pressable,
  StyleSheet,
  TextInput,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { fonts, radius, useAppTheme } from '../../theme';
import { AppText } from '../atoms';

type SearchBarProps = {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onSubmit?: () => void;
  /** When set the bar is a button (no keyboard), e.g. on Home. */
  onPress?: () => void;
  onFilterPress?: () => void;
  autoFocus?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function SearchBar({
  placeholder = 'City, community or building',
  value,
  onChangeText,
  onSubmit,
  onPress,
  onFilterPress,
  autoFocus,
  style,
}: SearchBarProps) {
  const { colors } = useAppTheme();
  const body = onPress ? (
    <AppText muted={!value} numberOfLines={1} style={styles.flex}>
      {value || placeholder}
    </AppText>
  ) : (
    <TextInput
      style={[styles.input, { color: colors.textPrimary }]}
      placeholder={placeholder}
      placeholderTextColor={colors.textSecondary}
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      returnKeyType="search"
      autoFocus={autoFocus}
      autoCorrect={false}
    />
  );

  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      accessibilityRole={onPress ? 'search' : undefined}
      style={[
        styles.bar,
        { backgroundColor: colors.surface, borderColor: colors.border },
        style,
      ]}
    >
      <Search size={20} color={colors.textSecondary} strokeWidth={1.8} />
      {body}
      {onFilterPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Filters"
          onPress={onFilterPress}
          style={[styles.filter, { backgroundColor: colors.primary }]}
        >
          <SlidersHorizontal size={18} color={colors.onPrimary} />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingLeft: 14,
    paddingRight: 6,
  },
  flex: { flex: 1 },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.regular,
    paddingVertical: 12,
  },
  filter: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
