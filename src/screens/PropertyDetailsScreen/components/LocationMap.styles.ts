import { StyleSheet } from 'react-native';
import { radius } from '../../../theme';

export const styles = StyleSheet.create({
  frame: {
    height: 170,
    borderRadius: radius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  fill: { flex: 1 },
  marker: { alignItems: 'center' },
  bubble: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.sm,
  },
  tail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
});
