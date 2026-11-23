import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  title: { fontSize: 18, lineHeight: 24, marginTop: 4, marginBottom: 6 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  tile: {
    flexGrow: 1,
    flexBasis: '45%',
    maxWidth: '50%',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 10,
    gap: 6,
  },
  valueRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  value: { flexShrink: 1 },
});
