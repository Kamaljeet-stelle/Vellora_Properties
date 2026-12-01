import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: radius.lg, overflow: 'hidden' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  title: { letterSpacing: 0.8 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  body: {
    gap: spacing.md,
    padding: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
