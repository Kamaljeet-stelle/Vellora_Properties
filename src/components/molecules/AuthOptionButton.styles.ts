import { StyleSheet } from 'react-native';
import { radius } from '../../theme';

export const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: radius.sm,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 16,
  },
  disabled: { opacity: 0.5 },
});
