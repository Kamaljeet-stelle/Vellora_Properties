import { StyleSheet } from 'react-native';
import { radius, colors as brand } from '../../../theme';

export const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: brand.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});
