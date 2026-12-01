import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  cover: { width: 64, height: 52, borderRadius: radius.sm },
  body: { flex: 1, gap: 3 },
  stats: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  attentionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: 4,
  },
  initial: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
