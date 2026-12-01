import { Eye, MessageSquare } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, StatusPill } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AgentPerformance } from '../../../types';
import { styles } from './TopListingRow.styles';

type TopListing = AgentPerformance['topListings'][number];

/** "Top listings" row: title (opens the property when public), ref, views, leads, status. */
export const TopListingRow = memo(function TopListingRowBase({
  listing: l,
  onOpen,
}: {
  listing: TopListing;
  onOpen: (slug: string) => void;
}) {
  const { colors } = useAppTheme();
  const slug = l.slug;
  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      {slug ? (
        <Pressable accessibilityRole="link" onPress={() => onOpen(slug)}>
          <AppText variant="label" color={colors.primary} numberOfLines={2}>
            {l.title}
          </AppText>
        </Pressable>
      ) : (
        <AppText variant="label" numberOfLines={2}>
          {l.title}
        </AppText>
      )}
      <View style={styles.meta}>
        {l.reference ? (
          <AppText variant="caption" muted numberOfLines={1}>
            {l.reference}
          </AppText>
        ) : null}
        <View style={styles.stat}>
          <Eye size={13} color={colors.textSecondary} />
          <AppText variant="caption" muted>
            {l.views}
          </AppText>
        </View>
        <View style={styles.stat}>
          <MessageSquare size={13} color={colors.textSecondary} />
          <AppText variant="caption" muted>
            {l.leads}
          </AppText>
        </View>
        <View style={styles.spacer} />
        <StatusPill status={l.status} />
      </View>
    </View>
  );
});
