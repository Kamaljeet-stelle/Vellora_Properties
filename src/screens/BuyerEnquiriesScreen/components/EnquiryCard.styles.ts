import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  top: { flexDirection: 'row', gap: spacing.sm },
  image: { width: 88, height: 72, borderRadius: radius.sm },
  text: { flex: 1, gap: 4 },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: spacing.md,
    rowGap: spacing.xxs,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.xs,
  },
  link: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  sent: { marginLeft: 'auto' },
});
