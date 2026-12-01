import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: spacing.xl, gap: spacing.md },
  intro: { gap: spacing.sm },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  carousel: { paddingHorizontal: spacing.sm, gap: spacing.sm },
  rows: { gap: spacing.xs },
  loader: { marginTop: spacing.xxl },
});
