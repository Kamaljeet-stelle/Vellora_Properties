import { StyleSheet } from 'react-native';
import { spacing } from '../../../theme';

export const SIZE = 72;

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  image: { width: SIZE, height: SIZE, borderRadius: SIZE / 2 },
  body: { flex: 1, gap: spacing.xxs, alignItems: 'flex-start' },
});
