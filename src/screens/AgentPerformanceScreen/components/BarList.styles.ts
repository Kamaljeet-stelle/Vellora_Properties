import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  list: { gap: spacing.xs, paddingVertical: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  label: { width: 88 },
  track: { flex: 1, height: 10, borderRadius: radius.pill, overflow: 'hidden' },
  bar: { height: '100%', borderRadius: radius.pill },
  value: { minWidth: 32, textAlign: 'right' },
  empty: { paddingVertical: spacing.sm },
});
