import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../../theme';

export const styles = StyleSheet.create({
  label: { marginBottom: 8 },
  below: { marginTop: 6 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  tile: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.xs,
    gap: 6,
  },
  tileImage: { width: 104, height: 76, borderRadius: radius.sm },
  clear: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  newPhotos: { marginTop: spacing.xs },
  addGallery: { marginTop: spacing.sm },
  link: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
