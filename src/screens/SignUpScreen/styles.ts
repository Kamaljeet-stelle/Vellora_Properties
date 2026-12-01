import { StyleSheet } from 'react-native';
import { fonts, spacing } from '../../theme';

export const styles = StyleSheet.create({
  required: { marginTop: spacing.xl },
  link: { fontFamily: fonts.semibold },
  footer: { alignSelf: 'stretch' },
  roleGroup: { gap: spacing.xs },
  roleLabel: { marginTop: spacing.xs },
});
