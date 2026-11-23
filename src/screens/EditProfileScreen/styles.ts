import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.xs,
  },
  avatar: {
    alignItems: 'center',
    marginTop: spacing.xxs,
    marginBottom: spacing.md,
  },
});
