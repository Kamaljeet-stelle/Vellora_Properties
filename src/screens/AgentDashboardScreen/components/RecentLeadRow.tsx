import { memo } from 'react';
import { View } from 'react-native';
import { AppText, StatusPill } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AgentLeadSummary } from '../../../types';
import { styles } from './RecentLeadRow.styles';

const join = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join(' · ');

/** "Recent leads" row: initial, name, source · subject · received, status. */
export const RecentLeadRow = memo(function RecentLeadRowBase({
  lead,
}: {
  lead: AgentLeadSummary;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={[styles.initial, { backgroundColor: colors.primarySoft }]}>
        <AppText variant="label" color={colors.primary}>
          {lead.name.charAt(0).toUpperCase()}
        </AppText>
      </View>
      <View style={styles.body}>
        <AppText variant="label" numberOfLines={1}>
          {lead.name}
        </AppText>
        <AppText variant="caption" muted numberOfLines={2}>
          {join(lead.source, lead.subject ?? 'General enquiry', lead.received)}
        </AppText>
      </View>
      <StatusPill status={lead.status} />
    </View>
  );
});
