import { StyleSheet } from 'react-native';
import { spacing } from '../../../theme';

export const styles = StyleSheet.create({
  row: {
    gap: 6,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  meta: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  spacer: { flex: 1 },
});
