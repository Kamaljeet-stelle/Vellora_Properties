import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
  },
  heading: { marginBottom: spacing.sm },
  card: { borderWidth: 1, borderRadius: radius.md, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  divider: { borderTopWidth: 1 },
  text: { flex: 1, gap: 2 },
});
