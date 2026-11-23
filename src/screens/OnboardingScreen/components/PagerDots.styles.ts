import { StyleSheet } from 'react-native';
import { radius, colors as brand } from '../../../theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 },
  dot: { height: 10, borderRadius: radius.pill },
  active: { width: 26, backgroundColor: brand.sand },
  inactive: { width: 14, backgroundColor: brand.gray },
});
