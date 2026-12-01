import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  top: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  list: { flexGrow: 1, paddingBottom: spacing.xl },
  loader: { marginTop: spacing.xxl },
  footerLoader: { marginVertical: spacing.md },
});
