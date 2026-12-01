import { Eye, MessageSquare } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { AppButton, AppText, PropertyImage } from '../atoms';
import { StatusPill } from '../molecules';
import { useAppTheme } from '../../theme';
import type {
  OwnerPropertySummary,
  OwnerRecentEnquiry,
} from '../../types';
import { styles } from './DashboardRows.styles';

const join = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join(' · ');

/** "My properties" row: cover, title (opens edit), meta, counters, status. */
export const PropertySummaryRow = memo(function PropertySummaryRowBase({
  property: p,
  onEdit,
}: {
  property: OwnerPropertySummary;
  onEdit: (id: string) => void;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      {p.cover ? (
        <PropertyImage uri={p.cover} style={styles.cover} />
      ) : (
        <View style={[styles.cover, { backgroundColor: colors.primarySoft }]} />
      )}
      <View style={styles.body}>
        <Pressable accessibilityRole="link" onPress={() => onEdit(p.id)}>
          <AppText variant="label" numberOfLines={1}>
            {p.title}
          </AppText>
        </Pressable>
        <AppText variant="caption" muted numberOfLines={1}>
          {join(p.location, p.reference)}
        </AppText>
        <View style={styles.stats}>
          {p.price ? (
            <AppText variant="label" color={colors.primary}>
              {p.price}
            </AppText>
          ) : null}
          <View style={styles.stat}>
            <Eye size={13} color={colors.textSecondary} />
            <AppText variant="caption" muted>
              {p.views}
            </AppText>
          </View>
          <View style={styles.stat}>
            <MessageSquare size={13} color={colors.textSecondary} />
            <AppText variant="caption" muted>
              {p.enquiries}
            </AppText>
          </View>
        </View>
      </View>
      <StatusPill status={p.status} />
    </View>
  );
});

/** "Needs your attention" row with a "Fix & submit" link to the edit form. */
export const AttentionRow = memo(function AttentionRowBase({
  property: p,
  onFix,
}: {
  property: OwnerPropertySummary;
  onFix: (id: string) => void;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={styles.body}>
        <AppText variant="label" numberOfLines={1}>
          {p.title}
        </AppText>
        <AppText variant="caption" muted numberOfLines={2}>
          {join(p.reference, p.note)}
        </AppText>
        <View style={styles.attentionActions}>
          <StatusPill status={p.status} />
          <AppButton
            title="Fix & submit"
            variant="outline"
            size="sm"
            fullWidth={false}
            onPress={() => onFix(p.id)}
          />
        </View>
      </View>
    </View>
  );
});

/** "Recent enquiries" row: initial avatar, name, subject · received, status. */
export const RecentEnquiryRow = memo(function RecentEnquiryRowBase({
  enquiry: e,
}: {
  enquiry: OwnerRecentEnquiry;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={[styles.initial, { backgroundColor: colors.primarySoft }]}>
        <AppText variant="label" color={colors.primary}>
          {e.name.charAt(0).toUpperCase()}
        </AppText>
      </View>
      <View style={styles.body}>
        <AppText variant="label" numberOfLines={1}>
          {e.name}
        </AppText>
        <AppText variant="caption" muted numberOfLines={1}>
          {join(e.subject ?? 'General enquiry', e.received)}
        </AppText>
      </View>
      <StatusPill status={e.status} />
    </View>
  );
});
