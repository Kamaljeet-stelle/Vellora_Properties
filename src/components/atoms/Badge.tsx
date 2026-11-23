import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { radius, useAppTheme } from '../../theme';
import { AppText } from './AppText';

export type BadgeTone = 'featured' | 'verified' | 'sand' | 'outline' | 'muted';

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
};

export function Badge({
  label,
  tone = 'sand',
  size = 'sm',
  style,
}: BadgeProps) {
  const { colors } = useAppTheme();
  const tones: Record<BadgeTone, { bg: string; fg: string; border?: string }> =
    {
      featured: { bg: colors.primary, fg: colors.onPrimary },
      verified: {
        bg: colors.surface,
        fg: colors.success,
        border: colors.successBorder,
      },
      sand: { bg: colors.primarySoft, fg: colors.primary },
      outline: {
        bg: colors.surface,
        fg: colors.textPrimary,
        border: colors.textPrimary,
      },
      muted: { bg: colors.textMuted, fg: colors.onPrimary },
    };
  const { bg, fg, border } = tones[tone];
  return (
    <View
      style={[
        styles.badge,
        size === 'md' ? styles.md : styles.sm,
        { backgroundColor: bg },
        border ? [styles.bordered, { borderColor: border }] : null,
        style,
      ]}
    >
      <AppText variant={size === 'md' ? 'label' : 'tiny'} color={fg}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderRadius: radius.xs },
  sm: { paddingHorizontal: 7, paddingVertical: 3 },
  bordered: { borderWidth: 1 },
  md: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill },
});
