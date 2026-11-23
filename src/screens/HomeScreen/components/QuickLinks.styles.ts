import { StyleSheet } from 'react-native';
import { spacing, radius } from '../../../theme';

export const styles = StyleSheet.create({
  group: {
    marginHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 50,
    paddingHorizontal: spacing.sm,
  },
  label: { flex: 1 },
});
