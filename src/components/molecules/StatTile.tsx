import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { radius, spacing, useAppTheme } from '../../theme';
import { AppText } from '../atoms';

type StatTileProps = {
  icon: LucideIcon;
  value: string | number;
  label: string;
  hint?: string;
  onPress?: () => void;
};

/** Dashboard counter card (icon, big number, label, hint). Lay out 2 per row. */
export function StatTile({ icon: Icon, value, label, hint, onPress }: StatTileProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${label}: ${value}${hint ? `, ${hint}` : ''}`}
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.icon, { backgroundColor: colors.primarySoft }]}>
        <Icon size={18} color={colors.primary} strokeWidth={1.8} />
      </View>
      <AppText variant="sectionTitle">{String(value)}</AppText>
      <AppText variant="label" numberOfLines={1}>
        {label}
      </AppText>
      {hint ? (
        // Two lines: hints like "No earlier period to compare" don't fit in one.
        <AppText variant="caption" muted numberOfLines={2}>
          {hint}
        </AppText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexBasis: '47%',
    flexGrow: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.sm,
    gap: 2,
  },
  pressed: { opacity: 0.85 },
  icon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxs,
  },
});
