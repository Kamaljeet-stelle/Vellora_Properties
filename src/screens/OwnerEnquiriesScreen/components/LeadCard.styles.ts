import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs },
  flex: { flex: 1 },
  meta: { marginTop: 4 },
  links: { flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.md, rowGap: 4 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  editRow: { flexDirection: 'row', gap: spacing.sm },
  status: { width: 140 },
});
