import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { AppButton, AppText } from '../atoms';
import { useAppTheme } from '../../theme';
import { styles } from './DashboardCard.styles';

type DashboardCardProps = {
  title: string;
  onViewAll?: () => void;
  children: ReactNode;
};

/** White card with a heading and optional "View all" link. */
export function DashboardCard({ title, onViewAll, children }: DashboardCardProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.header}>
        <AppText variant="cardTitle">{title}</AppText>
        {onViewAll ? (
          <Pressable accessibilityRole="link" hitSlop={8} onPress={onViewAll}>
            <AppText variant="label" color={colors.primary}>
              View all
            </AppText>
          </Pressable>
        ) : null}
      </View>
      {children}
    </View>
  );
}

type CardEmptyProps = {
  icon: LucideIcon;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Compact empty state inside a dashboard card. */
export function CardEmpty({ icon: Icon, text, actionLabel, onAction }: CardEmptyProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.empty}>
      <Icon size={28} color={colors.textMuted} strokeWidth={1.5} />
      <AppText variant="caption" muted center>
        {text}
      </AppText>
      {actionLabel && onAction ? (
        <AppButton
          title={actionLabel}
          size="sm"
          fullWidth={false}
          onPress={onAction}
          style={styles.emptyAction}
        />
      ) : null}
    </View>
  );
}
