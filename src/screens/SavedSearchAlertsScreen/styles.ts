import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  // flexGrow lets the empty state fill the screen and centre itself.
  list: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
  },
  separator: { height: spacing.sm },
  loader: { marginTop: spacing.xxl },
});
