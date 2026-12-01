import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  intro: { paddingBottom: spacing.md },
  separator: { height: spacing.sm },
  loader: { marginTop: spacing.xxl },
  footerLoader: { marginVertical: spacing.md },
});
