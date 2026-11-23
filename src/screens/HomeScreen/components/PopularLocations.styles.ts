import { StyleSheet } from 'react-native';
import { spacing, radius } from '../../../theme';

export const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  header: { paddingHorizontal: spacing.md },
  list: { paddingHorizontal: spacing.md, gap: spacing.sm },
  tile: { width: 156, height: 176, justifyContent: 'flex-end' },
  image: { borderRadius: radius.md },
  text: { padding: spacing.sm },
  name: { fontSize: 18, lineHeight: 23 },
});
