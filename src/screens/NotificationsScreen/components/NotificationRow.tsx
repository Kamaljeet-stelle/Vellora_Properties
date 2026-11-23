import { History } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, IconTile } from '../../../components';
import type { AppNotification } from '../../../types';
import { spacing, useAppTheme } from '../../../theme';
import { timeAgo } from '../../../utils';

type NotificationRowProps = {
  notification: AppNotification;
  unread: boolean;
  onPress: (id: string) => void;
};

export const NotificationRow = memo(function NotificationRowBase({
  notification,
  unread,
  onPress,
}: NotificationRowProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: unread }}
      accessibilityHint={unread ? 'Marks this notification as read' : undefined}
      onPress={() => onPress(notification.id)}
      style={[
        styles.row,
        { borderBottomColor: colors.border },
        unread && { backgroundColor: colors.surface },
      ]}
    >
      <IconTile icon={History} size={32} />
      <View style={styles.text}>
        <AppText variant="cardTitle">{notification.title}</AppText>
        <AppText variant="caption" muted>
          {notification.body}
        </AppText>
        <AppText variant="caption" color={colors.primary} style={styles.time}>
          {timeAgo(notification.createdAt)}
        </AppText>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  text: { flex: 1, gap: 2 },
  time: { marginTop: 4 },
});
