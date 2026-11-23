import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { radius, spacing, useAppTheme } from '../../theme';
import { AppText } from '../atoms';

export type MenuItem = {
  key: string;
  label: string;
  icon?: LucideIcon;
  value?: string;
  danger?: boolean;
  chevron?: boolean;
  onPress?: () => void;
};

/** Bordered white card of tappable rows (Profile, Help, Home quick links). */
export function MenuGroup({ items }: { items: MenuItem[] }) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.group,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      {items.map((item, index) => {
        const tint = item.danger ? colors.danger : colors.textPrimary;
        const Icon = item.icon;
        return (
          <Pressable
            key={item.key}
            onPress={item.onPress}
            style={({ pressed }) => [
              styles.row,
              index > 0 && { borderTopWidth: 1, borderTopColor: colors.border },
              pressed && { backgroundColor: colors.surfaceMuted },
            ]}
          >
            {Icon ? (
              <Icon
                size={18}
                color={item.danger ? colors.danger : colors.primary}
                strokeWidth={1.6}
              />
            ) : null}
            <AppText style={styles.label} color={tint}>
              {item.label}
            </AppText>
            {item.value != null ? <AppText muted>{item.value}</AppText> : null}
            {item.chevron !== false && !item.danger ? (
              <ChevronRight
                size={18}
                color={colors.primary}
                strokeWidth={2.2}
              />
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { borderRadius: radius.md, borderWidth: 1, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 48,
    paddingHorizontal: spacing.sm,
  },
  label: { flex: 1 },
});
