import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  forgot: { alignSelf: 'flex-end', paddingVertical: spacing.xs },
  login: { marginTop: spacing.lg },
  formError: { marginTop: spacing.xxs },
  card: {
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
    alignItems: 'center',
  },
  cardButton: { alignSelf: 'stretch', marginHorizontal: spacing.xs },
});
