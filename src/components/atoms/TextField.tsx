import type { LucideIcon } from 'lucide-react-native';
import { ChevronDown, Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { fonts, radius, useAppTheme } from '../../theme';
import { AppText } from './AppText';

type TextFieldProps = TextInputProps & {
  /** Small label rendered above the field (Sell flow style). */
  label?: string;
  errorText?: string;
  prefix?: string;
  /** Makes the prefix a button (e.g. the phone dial-code picker). */
  onPrefixPress?: () => void;
  prefixAccessibilityLabel?: string;
  leftIcon?: LucideIcon;
  right?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
};

export function TextField({
  label,
  errorText,
  prefix,
  onPrefixPress,
  prefixAccessibilityLabel,
  leftIcon: LeftIcon,
  right,
  containerStyle,
  secureTextEntry,
  multiline,
  style,
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const { colors } = useAppTheme();
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ToggleIcon = visible ? EyeOff : Eye;
  const borderColor = errorText
    ? colors.danger
    : focused
    ? colors.primary
    : colors.border;

  return (
    <View style={containerStyle}>
      {label ? (
        <AppText variant="label" style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <View
        style={[
          styles.field,
          multiline && styles.fieldMultiline,
          { borderColor, backgroundColor: colors.surface },
        ]}
      >
        {LeftIcon ? (
          <LeftIcon size={20} color={colors.textSecondary} strokeWidth={1.6} />
        ) : null}
        {prefix && onPrefixPress ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={prefixAccessibilityLabel ?? prefix}
            hitSlop={6}
            onPress={onPrefixPress}
            style={[
              styles.prefix,
              styles.prefixButton,
              { borderRightColor: colors.border },
            ]}
          >
            <AppText>{prefix}</AppText>
            <ChevronDown size={16} color={colors.textSecondary} />
          </Pressable>
        ) : prefix ? (
          <View style={[styles.prefix, { borderRightColor: colors.border }]}>
            <AppText>{prefix}</AppText>
          </View>
        ) : null}
        <TextInput
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            { color: colors.textPrimary },
            style,
          ]}
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={secureTextEntry && !visible}
          multiline={multiline}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...inputProps}
        />
        {secureTextEntry ? (
          <Pressable
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
            onPress={() => setVisible(v => !v)}
          >
            <ToggleIcon size={20} color={colors.textMuted} />
          </Pressable>
        ) : (
          right
        )}
      </View>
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
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingHorizontal: 14,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  fieldMultiline: {
    alignItems: 'flex-start',
    minHeight: 110,
    paddingVertical: 12,
  },
  prefix: {
    paddingRight: 12,
    borderRightWidth: 1,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  prefixButton: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: fonts.regular,
  },
  inputMultiline: {
    paddingVertical: 0,
    textAlignVertical: 'top',
    minHeight: 86,
  },
  error: { marginTop: 6 },
});
