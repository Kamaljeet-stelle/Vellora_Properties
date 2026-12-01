import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.sm,
  },
  value: { flex: 1 },
  disabled: { opacity: 0.5 },
});
