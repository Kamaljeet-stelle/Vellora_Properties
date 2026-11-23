import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  tabs: { marginHorizontal: spacing.md, marginBottom: spacing.sm },
  list: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  separator: { height: spacing.sm },
  loader: { marginTop: spacing.xxl },
  emptySearches: { flexGrow: 1, justifyContent: 'center' },
  fullButton: { marginTop: spacing.md },
});
