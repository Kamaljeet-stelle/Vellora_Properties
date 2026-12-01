import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  row: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.xs,
    gap: spacing.xxs,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  alert: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  text: { flex: 1, gap: 2 },
  shrink: { flexShrink: 1 },
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xs,
    paddingVertical: 3,
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 7, height: 7, borderRadius: 4 },
  thumb: { width: 48, height: 40, borderRadius: radius.xs },
});
