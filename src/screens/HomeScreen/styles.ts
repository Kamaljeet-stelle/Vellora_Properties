import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingTop: spacing.md, paddingBottom: spacing.xl },
  header: { gap: spacing.xl, paddingBottom: spacing.sm },
  justListedHeader: { paddingHorizontal: spacing.md },
  item: { paddingHorizontal: spacing.md },
  separator: { height: spacing.sm },
  status: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  retry: { alignSelf: 'center' },
});
