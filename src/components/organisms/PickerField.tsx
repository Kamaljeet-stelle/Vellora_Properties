import { ChevronDown } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '../atoms';
import type { SheetOption } from './OptionSheet';
import { useAppTheme } from '../../theme';
import { styles } from './PickerField.styles';
import { SelectSheet } from './SelectSheet';

type PickerFieldProps = {
  label?: string;
  options: SheetOption[];
  /** '' (or undefined) = nothing chosen. */
  value?: string;
  onChange: (value: string) => void;
  /** Adds a first "empty" choice, e.g. "Not specified", "All sources". */
  emptyLabel?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  hint?: string;
  errorText?: string;
  style?: StyleProp<ViewStyle>;
};

/** Select input (website <select>) that opens a searchable sheet. */
export function PickerField({
  label,
  options,
  value,
  onChange,
  emptyLabel,
  placeholder = 'Select',
  searchPlaceholder,
  hint,
  errorText,
  style,
}: PickerFieldProps) {
  const { colors } = useAppTheme();
  const [open, setOpen] = useState(false);
  const all = useMemo(
    () => (emptyLabel ? [{ value: '', label: emptyLabel }, ...options] : options),
    [emptyLabel, options],
  );
  const selected = all.find(o => o.value === (value ?? ''));
  const text = selected?.label ?? (value ? value : emptyLabel ?? placeholder);
  const muted = !selected || (!value && !emptyLabel);

  return (
    <View style={style}>
      {label ? (
        <AppText variant="label" style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label ?? placeholder}: ${text}`}
        onPress={() => setOpen(true)}
        style={[
          styles.field,
          {
            backgroundColor: colors.surface,
            borderColor: errorText ? colors.danger : colors.border,
          },
        ]}
      >
        <AppText numberOfLines={1} muted={muted} style={styles.value}>
          {text}
        </AppText>
        <ChevronDown size={18} color={colors.textPrimary} strokeWidth={1.8} />
      </Pressable>
      {errorText ? (
        <AppText variant="caption" color={colors.danger} style={styles.below}>
          {errorText}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" muted style={styles.below}>
          {hint}
        </AppText>
      ) : null}
      <SelectSheet
        visible={open}
        title={label ?? placeholder}
        options={all}
        value={value ?? ''}
        searchPlaceholder={searchPlaceholder}
        onSelect={onChange}
        onClose={() => setOpen(false)}
      />
    </View>
  );
}
