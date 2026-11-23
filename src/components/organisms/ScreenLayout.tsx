import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme';
import { ScreenHeader } from './ScreenHeader';

type ScreenLayoutProps = {
  title?: string;
  leading?: 'back' | 'close' | 'none';
  onBack?: () => void;
  headerRight?: ReactNode;
  /** Hide the header entirely (screen renders its own top area). */
  hideHeader?: boolean;
  /** Sticky footer (e.g. primary CTA) above the home indicator. */
  footer?: ReactNode;
  children: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
};

/** Cream page with safe-area top, optional header and sticky footer. */
export function ScreenLayout({
  title,
  leading,
  onBack,
  headerRight,
  hideHeader = false,
  footer,
  children,
  contentStyle,
}: ScreenLayoutProps) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
    >
      {hideHeader ? null : (
        <ScreenHeader
          title={title}
          leading={leading}
          onBack={onBack}
          right={headerRight}
        />
      )}
      <View style={[styles.content, contentStyle]}>{children}</View>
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
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1 },
  footer: { paddingHorizontal: 16, paddingTop: 12 },
});
