import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  label: { marginBottom: 8 },
  below: { marginTop: 6 },
  slotRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  slotImage: {
    width: 132,
    height: 88,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  slotBody: { flex: 1, gap: spacing.xs },
  clear: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
