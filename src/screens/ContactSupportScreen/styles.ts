import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.xs,
  },
  intro: { marginBottom: spacing.sm },
  message: { minHeight: 140, textAlignVertical: 'top' },
});
