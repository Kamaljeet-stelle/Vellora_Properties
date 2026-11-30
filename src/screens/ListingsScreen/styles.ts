import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { paddingHorizontal: spacing.md, paddingBottom: spacing.xxl },
  separator: { height: spacing.md },
  status: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  alsoLike: { marginBottom: spacing.sm },
  footerLoader: { paddingVertical: spacing.lg },
});
