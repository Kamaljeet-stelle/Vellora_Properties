import { StyleSheet, Text, type TextProps } from 'react-native';
import { useAppTheme, type TypographyVariant } from '../../theme';

type AppTextProps = TextProps & {
  variant?: TypographyVariant;
  muted?: boolean;
  color?: string;
  center?: boolean;
};

export function AppText({
  variant = 'body',
  muted = false,
  color,
  center,
  style,
  ...rest
}: AppTextProps) {
  const { colors, typography } = useAppTheme();
  return (
    <Text
      style={[
        typography[variant],
        { color: color ?? (muted ? colors.textSecondary : colors.textPrimary) },
        center && styles.center,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
});
