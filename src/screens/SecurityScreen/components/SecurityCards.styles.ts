import { StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  headText: { flex: 1, gap: 2 },
  inset: {
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.creamDeep,
  },
  row: { flexDirection: 'row', gap: spacing.xs, flexWrap: 'wrap' },
  setup: { gap: spacing.sm },
  qr: {
    alignSelf: 'center',
    padding: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radius.sm,
  },
  code: { fontFamily: fonts.medium, letterSpacing: 1 },
});
