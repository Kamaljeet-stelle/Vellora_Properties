import { StyleSheet } from 'react-native';
import { fonts, radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  row: { marginBottom: spacing.xs },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  card: {
    marginTop: spacing.md,
    borderRadius: radius.md,
    overflow: 'hidden',
    minHeight: 116,
    justifyContent: 'center',
  },
  banner: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: '55%',
    opacity: 0.45,
  },
  cardBody: { padding: spacing.md, gap: 2 },
  amount: { fontFamily: fonts.semibold },
});
