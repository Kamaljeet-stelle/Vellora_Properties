import { StyleSheet } from 'react-native';
import { radius } from '../../theme';

export const styles = StyleSheet.create({
  label: { marginBottom: 8 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingHorizontal: 14,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  value: { flex: 1 },
  below: { marginTop: 6 },
});
