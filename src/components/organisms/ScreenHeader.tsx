import { useNavigation } from '@react-navigation/native';
import { ChevronLeft, X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { spacing, useAppTheme } from '../../theme';
import { AppText } from '../atoms';

type ScreenHeaderProps = {
  title?: string;
  /** back = chevron (default), close = X, none = no left button. */
  leading?: 'back' | 'close' | 'none';
  onBack?: () => void;
  right?: ReactNode;
};

export function ScreenHeader({
  title,
  leading = 'back',
  onBack,
  right,
}: ScreenHeaderProps) {
  const navigation = useNavigation();
  const { colors } = useAppTheme();
  const Icon = leading === 'close' ? X : ChevronLeft;
  const handleBack = onBack ?? (() => navigation.goBack());

  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {leading !== 'none' ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={leading === 'close' ? 'Close' : 'Back'}
            hitSlop={12}
            onPress={handleBack}
          >
            <Icon size={26} color={colors.textPrimary} strokeWidth={1.8} />
          </Pressable>
        ) : null}
      </View>
      <AppText variant="headerTitle" numberOfLines={1} style={styles.title}>
        {title}
      </AppText>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingHorizontal: spacing.md,
  },
  side: { minWidth: 64, flexDirection: 'row', alignItems: 'center' },
  right: { justifyContent: 'flex-end', gap: 12 },
  title: { flex: 1, textAlign: 'center' },
});
