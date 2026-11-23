import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
  },
  empty: { flexGrow: 1, justifyContent: 'center' },
  separator: { height: spacing.sm },
  loader: { marginTop: spacing.xxl },
});
