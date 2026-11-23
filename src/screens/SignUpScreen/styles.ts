import { StyleSheet } from 'react-native';
import { fonts, spacing } from '../../theme';

export const styles = StyleSheet.create({
  required: { marginTop: spacing.xl },
  link: { fontFamily: fonts.semibold },
  formError: { marginTop: spacing.xs },
  footer: { alignSelf: 'stretch' },
});
