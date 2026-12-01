import {
  BellRing,
  House,
  Info,
  MessageSquare,
  Trash2,
  type LucideIcon,
} from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AccountNotification } from '../../../types';
import { styles } from './NotificationRow.styles';

const KIND_ICONS: Record<string, LucideIcon> = {
  alert: BellRing,
  lead: MessageSquare,
  listing: House,
};

type NotificationRowProps = {
  notification: AccountNotification;
  onPress: (notification: AccountNotification) => void;
  onDelete: (notification: AccountNotification) => void;
};

export const NotificationRow = memo(function NotificationRowBase({
  notification,
  onPress,
  onDelete,
}: NotificationRowProps) {
  const { colors } = useAppTheme();
  const Icon = KIND_ICONS[notification.kind] ?? Info;
  const unread = !notification.read;
  return (
    <View
      style={[
        styles.row,
        { borderBottomColor: colors.border },
        unread && { backgroundColor: colors.surface },
      ]}
    >
      <View style={[styles.icon, { backgroundColor: colors.primarySoft }]}>
        <Icon size={18} color={colors.primary} strokeWidth={1.8} />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: unread }}
        accessibilityHint={unread ? 'Marks this alert as read' : undefined}
        onPress={() => onPress(notification)}
        style={styles.text}
      >
        <View style={styles.titleRow}>
          <AppText variant="cardTitle" style={styles.title}>
            {notification.title}
          </AppText>
          {unread ? (
            <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          ) : null}
        </View>
        {notification.message ? (
          <AppText variant="caption" muted>
            {notification.message}
          </AppText>
        ) : null}
        {notification.time ? (
          <AppText variant="tiny" color={colors.textMuted} style={styles.time}>
            {notification.time}
          </AppText>
        ) : null}
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Delete alert"
        hitSlop={10}
        onPress={() => onDelete(notification)}
        style={styles.delete}
      >
        <Trash2 size={18} color={colors.textSecondary} strokeWidth={1.6} />
      </Pressable>
    </View>
  );
});
