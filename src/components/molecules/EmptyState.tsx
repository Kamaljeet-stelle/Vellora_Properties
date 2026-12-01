import type { LucideIcon } from 'lucide-react-native';
import { SearchX } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { spacing, useAppTheme } from '../../theme';
import { AppButton, AppText } from '../atoms';

type EmptyStateProps = {
  title: string;
  message?: string;
  icon?: LucideIcon;
  actionLabel?: string;
  onAction?: () => void;
};

/** Illustration-style empty state: icon in layered sand circles, title, CTA. */
export function EmptyState({
  title,
  message,
  icon: Icon = SearchX,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.container}>
      <View style={[styles.halo, { backgroundColor: colors.primarySoft }]}>
        <View style={[styles.inner, { backgroundColor: colors.surface }]}>
          <Icon size={44} color={colors.primary} strokeWidth={1.4} />
        </View>
      </View>
      <AppText variant="cardTitle" center style={styles.title}>
        {title}
      </AppText>
      {message ? (
        <AppText variant="caption" muted center>
          {message}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <AppButton
          title={actionLabel}
          fullWidth={false}
          onPress={onAction}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
  },
  halo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  inner: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 18, marginBottom: 6 },
  // AppButton's auto width aligns to flex-start; empty states are centered.
  button: { marginTop: spacing.lg, paddingHorizontal: 28, alignSelf: 'center' },
});
