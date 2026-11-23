import { StyleSheet } from 'react-native';
import { fonts, spacing } from '../../theme';

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xxl * 2,
  },
  halo: {
    width: 190,
    height: 190,
    borderRadius: 95,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  inner: {
    width: 124,
    height: 124,
    borderRadius: 62,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 18, marginBottom: 6 },
  message: { maxWidth: 280 },
  reference: { fontFamily: fonts.semibold },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.lg,
    alignSelf: 'stretch',
  },
  action: { flexShrink: 1 },
});
