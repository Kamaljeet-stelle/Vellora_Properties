import { StyleSheet } from 'react-native';
import { spacing } from '../../../theme';

export const styles = StyleSheet.create({
  list: { paddingHorizontal: spacing.md, gap: spacing.md },
  item: { alignItems: 'center', gap: 6, minWidth: 70 },
});
