import { StyleSheet } from 'react-native';
import { spacing } from '../../../theme';

export const styles = StyleSheet.create({
  illustration: { alignItems: 'center', marginVertical: spacing.md },
  halo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: { marginHorizontal: spacing.md, marginBottom: spacing.lg },
  actions: { flexDirection: 'row', gap: spacing.xs },
  flex: { flex: 1 },
});
