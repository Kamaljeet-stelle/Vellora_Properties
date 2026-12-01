import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: { gap: spacing.md, paddingBottom: spacing.md },
  agents: { gap: spacing.xs },
  separator: { height: spacing.sm },
  loader: { marginTop: spacing.xl },
  more: { marginVertical: spacing.md },
});
