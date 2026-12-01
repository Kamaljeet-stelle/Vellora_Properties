import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './DashboardSection.styles';

type DashboardSectionProps = {
  icon: LucideIcon;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Shown instead of children when the section has no rows. */
  empty?: { title?: string; message: string };
  children?: ReactNode;
};

export function DashboardSection({
  icon: Icon,
  title,
  actionLabel,
  onAction,
  empty,
  children,
}: DashboardSectionProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.section,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.head}>
        <View style={styles.titleRow}>
          <Icon size={18} color={colors.primary} strokeWidth={1.8} />
          <AppText variant="cardTitle">{title}</AppText>
        </View>
        {actionLabel && onAction ? (
          <Pressable accessibilityRole="link" hitSlop={8} onPress={onAction}>
            <AppText variant="label" color={colors.primary}>
              {actionLabel}
            </AppText>
          </Pressable>
        ) : null}
      </View>
      {empty ? (
        <View style={styles.empty}>
          {empty.title ? (
            <AppText variant="bodyMedium" center>
              {empty.title}
            </AppText>
          ) : null}
          <AppText variant="caption" muted center>
            {empty.message}
          </AppText>
        </View>
      ) : (
        children
      )}
    </View>
  );
}
