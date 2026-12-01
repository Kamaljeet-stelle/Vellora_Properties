import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  section: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  title: { letterSpacing: 0.8, marginBottom: spacing.sm },
  body: { gap: spacing.md },
  /** Side-by-side fields inside a section. */
  row: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
