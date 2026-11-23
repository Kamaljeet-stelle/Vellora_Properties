import { StyleSheet } from 'react-native';
import { colors as brand, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: brand.ink },
  skip: {
    position: 'absolute',
    right: spacing.md,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: brand.sand,
  },
  footer: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: 0,
    gap: spacing.sm,
  },
  dots: { marginBottom: spacing.md },
});
