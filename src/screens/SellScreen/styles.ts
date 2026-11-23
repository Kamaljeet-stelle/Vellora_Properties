import { StyleSheet } from 'react-native';
import { radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.md, paddingBottom: spacing.xl },
  hero: { width: '100%', height: 170, borderRadius: radius.md },
  heading: { marginTop: spacing.lg, marginBottom: spacing.sm },
  benefits: { gap: spacing.sm },
  benefit: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  benefitText: { flex: 1, gap: 2 },
  actions: { marginTop: spacing.xxl * 2, gap: spacing.xs },
});
