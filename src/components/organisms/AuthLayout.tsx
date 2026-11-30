import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing, useAppTheme } from '../../theme';
import { AppText, Logo } from '../atoms';
import { ScreenHeader } from './ScreenHeader';

type AuthLayoutProps = {
  /** Title node so a word can be highlighted, e.g. "Welcome to <Welvorra>". */
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  showBack?: boolean;
};

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  showBack = true,
}: AuthLayoutProps) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={[
        styles.screen,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {showBack ? <ScreenHeader /> : null}
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Math.max(insets.bottom, 20) },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brand}>
          <Logo />
        </View>
        {typeof title === 'string' ? (
          <AppText variant="display" center>
            {title}
          </AppText>
        ) : (
          title
        )}
        {subtitle ? (
          <AppText variant="caption" muted center style={styles.subtitle}>
            {subtitle}
          </AppText>
        ) : null}
        <View style={styles.form}>{children}</View>
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: spacing.md },
  brand: {
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  subtitle: { marginTop: 6 },
  form: { gap: 10, marginTop: spacing.xl },
  footer: { marginTop: 'auto', paddingTop: spacing.xl, alignItems: 'center' },
});
