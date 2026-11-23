import { StyleSheet } from 'react-native';
import { spacing, radius, colors as brand } from '../../../theme';

export const styles = StyleSheet.create({
  banner: {
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: brand.primary,
    overflow: 'hidden',
    gap: spacing.sm,
  },
  art: { position: 'absolute', top: 0, right: 0, bottom: 0, width: '52%' },
  image: { width: '100%', height: '100%', opacity: 0.85 },
  title: { maxWidth: '60%' },
  cta: {
    alignSelf: 'flex-start',
    backgroundColor: brand.sand,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  pressed: { opacity: 0.8 },
});
