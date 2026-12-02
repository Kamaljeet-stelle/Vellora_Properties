import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  button: { marginTop: spacing.lg },
  sentCard: {
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resend: { alignSelf: 'center', paddingVertical: spacing.sm },
});
