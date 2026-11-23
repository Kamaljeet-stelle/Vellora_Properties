import { useNavigation } from '@react-navigation/native';
import { X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors as brand, radius, spacing, useAppTheme } from '../../theme';
import { AppText } from '../atoms';

type SheetScreenProps = {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Sheet height as a fraction of the screen. */
  height?: `${number}%`;
};

/**
 * Bottom-sheet look for routes registered with presentation 'transparentModal'
 * (Filters, Contact agent). Tapping the backdrop or X goes back.
 */
export function SheetScreen({
  title,
  children,
  footer,
  height = '92%',
}: SheetScreenProps) {
  const navigation = useNavigation();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={styles.backdrop}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={navigation.goBack}
        accessibilityLabel="Close"
      />
      <View style={[styles.sheet, { backgroundColor: colors.surface, height }]}>
        <View
          style={[styles.handle, { backgroundColor: colors.primarySoft }]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={12}
          onPress={navigation.goBack}
          style={styles.close}
        >
          <X size={20} color={colors.primary} />
        </Pressable>
        {title ? (
          <AppText variant="headerTitle" center style={styles.title}>
            {title}
          </AppText>
        ) : null}
        <View style={styles.body}>{children}</View>
        {footer ? (
          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom, 16) },
            ]}
          >
            {footer}
          </View>
        ) : null}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: brand.overlay,
  },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: 10,
  },
  handle: { alignSelf: 'center', width: 90, height: 6, borderRadius: 3 },
  close: { position: 'absolute', top: 18, right: 18, zIndex: 1 },
  title: { marginTop: 14, marginBottom: 8 },
  body: { flex: 1 },
  footer: { paddingHorizontal: spacing.md, paddingTop: 12 },
});
