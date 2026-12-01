import {
  BellRing,
  ChevronRight,
  House,
  Info,
  MessageSquare,
  type LucideIcon,
} from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, StatusPill, PropertyImage } from '../../../components';
import { useAppTheme } from '../../../theme';
import type {
  AccountEnquiry,
  AccountNotification,
  AccountSavedSearch,
} from '../../../types';
import { enquiryLine } from '../data';
import { styles } from './DashboardRows.styles';

const KIND_ICONS: Record<string, LucideIcon> = {
  alert: BellRing,
  lead: MessageSquare,
  listing: House,
};

export const SearchSummaryRow = memo(function SearchSummaryRowBase({
  search,
  onOpen,
}: {
  search: AccountSavedSearch;
  onOpen: (search: AccountSavedSearch) => void;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, { borderTopColor: colors.border }]}>
      <View style={styles.between}>
        <View style={styles.text}>
          <AppText variant="bodyMedium" numberOfLines={1}>
            {search.name}
          </AppText>
          {search.summary ? (
            <AppText variant="caption" muted numberOfLines={1}>
              {search.summary}
            </AppText>
          ) : null}
        </View>
        {search.newThisWeek ? (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <AppText variant="tiny" color={colors.onPrimary}>
              {search.newThisWeek} new
            </AppText>
          </View>
        ) : null}
      </View>
      <View style={styles.between}>
        <View style={styles.inline}>
          <BellRing size={13} color={colors.textSecondary} />
          <AppText variant="caption" muted>
            {search.isActive ? search.alertLabel : 'Paused'}
          </AppText>
        </View>
        <Pressable
          accessibilityRole="link"
          hitSlop={8}
          onPress={() => onOpen(search)}
          style={styles.inline}
        >
          <AppText variant="label" color={colors.primary}>
            {search.matches} results
          </AppText>
          <ChevronRight size={15} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
});

export const AlertSummaryRow = memo(function AlertSummaryRowBase({
  notification,
  onPress,
}: {
  notification: AccountNotification;
  onPress: () => void;
}) {
  const { colors } = useAppTheme();
  const Icon = KIND_ICONS[notification.kind] ?? Info;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.row, styles.alert, { borderTopColor: colors.border }]}
    >
      <View style={[styles.icon, { backgroundColor: colors.primarySoft }]}>
        <Icon size={16} color={colors.primary} strokeWidth={1.8} />
      </View>
      <View style={styles.text}>
        <View style={styles.inline}>
          <AppText variant="label" numberOfLines={1} style={styles.shrink}>
            {notification.title}
          </AppText>
          {notification.read ? null : (
            <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          )}
        </View>
        {notification.message ? (
          <AppText variant="caption" muted numberOfLines={2}>
            {notification.message}
          </AppText>
        ) : null}
      </View>
      {notification.time ? (
        <AppText variant="tiny" color={colors.textMuted}>
          {notification.time}
        </AppText>
      ) : null}
    </Pressable>
  );
});

export const EnquirySummaryRow = memo(function EnquirySummaryRowBase({
  enquiry,
  onPress,
}: {
  enquiry: AccountEnquiry;
  onPress: () => void;
}) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.row, styles.alert, { borderTopColor: colors.border }]}
    >
      {enquiry.subject?.image ? (
        <PropertyImage
          uri={enquiry.subject.image}
          style={[styles.thumb, { backgroundColor: colors.surfaceMuted }]}
          accessibilityLabel={enquiry.subject.title}
        />
      ) : null}
      <View style={styles.text}>
        <AppText variant="label" numberOfLines={1}>
          {enquiry.subject?.title ?? 'General enquiry'}
        </AppText>
        <AppText variant="caption" muted numberOfLines={1}>
          {enquiryLine(enquiry)}
        </AppText>
      </View>
      <StatusPill status={enquiry.status} />
    </Pressable>
  );
});
