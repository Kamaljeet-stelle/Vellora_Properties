import { StyleSheet } from 'react-native';
import { spacing } from '../../../theme';

/** Shared spacing for every step body. */
export const stepStyles = StyleSheet.create({
  container: { gap: spacing.md },
  heading: { marginBottom: -spacing.xxs },
  group: { gap: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  row: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
