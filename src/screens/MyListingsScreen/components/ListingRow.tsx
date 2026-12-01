import { Ellipsis } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Badge, Price, PropertyImage } from '../../../components';
import type { MyListing } from '../../../types';
import { radius, spacing, useAppTheme } from '../../../theme';
import { timeAgo } from '../../../utils';
import { LISTING_STATUS_LABELS } from '../data';

type ListingRowProps = {
  listing: MyListing;
  onMore: (listing: MyListing) => void;
};

export const ListingRow = memo(function ListingRowBase({
  listing,
  onMore,
}: ListingRowProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      {listing.image ? (
        <PropertyImage uri={listing.image} style={styles.image} />
      ) : (
        <View style={[styles.image, { backgroundColor: colors.primarySoft }]} />
      )}
      <View style={styles.body}>
        <Badge
          label={LISTING_STATUS_LABELS[listing.status]}
          tone="sand"
          size="md"
        />
        <AppText variant="caption" muted numberOfLines={1}>
          {listing.title}
        </AppText>
        <Price value={listing.price} />
        <AppText variant="caption" muted>
          {listing.reference} ·{' '}
          <AppText variant="caption" color={colors.primary}>
            {timeAgo(listing.createdAt)}
          </AppText>
        </AppText>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Options for ${listing.reference}`}
        hitSlop={10}
        onPress={() => onMore(listing)}
        style={styles.more}
      >
        <Ellipsis size={24} color={colors.textPrimary} strokeWidth={2.4} />
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: 10,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: radius.sm,
    alignSelf: 'center',
  },
  body: { flex: 1, gap: 3 },
  more: { alignSelf: 'flex-start' },
});
