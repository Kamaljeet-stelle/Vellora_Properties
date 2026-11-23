import { StyleSheet } from 'react-native';
import { spacing, radius } from '../../../theme';

export const styles = StyleSheet.create({
  box: {
    borderRadius: radius.sm,
    borderWidth: 1,
    padding: spacing.sm,
    gap: 6,
    marginTop: spacing.md,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bullet: { width: 4, height: 4, borderRadius: 2 },
});
