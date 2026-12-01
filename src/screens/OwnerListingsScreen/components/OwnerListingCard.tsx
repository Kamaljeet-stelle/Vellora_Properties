import { Eye, MessageSquare, Trash2 } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { AppButton, AppText, StatusPill, PropertyImage } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { ListingAction, OwnerListing } from '../../../types';
import { ACTION_LABELS } from '../data';
import { styles } from './OwnerListingCard.styles';

type OwnerListingCardProps = {
  listing: OwnerListing;
  busy: boolean;
  onEdit: (listing: OwnerListing) => void;
  onView: (listing: OwnerListing) => void;
  onAction: (listing: OwnerListing, action: ListingAction) => void;
  onDelete: (listing: OwnerListing) => void;
};

export const OwnerListingCard = memo(function OwnerListingCardBase({
  listing,
  busy,
  onEdit,
  onView,
  onAction,
  onDelete,
}: OwnerListingCardProps) {
  const { colors } = useAppTheme();
  const meta = [listing.price, listing.location, listing.type]
    .filter(Boolean)
    .join(' · ');
  const canView = listing.status.value === 'published' && !!listing.slug;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.top}>
        {listing.cover ? (
          <PropertyImage uri={listing.cover} style={styles.cover} />
        ) : (
          <View
            style={[styles.cover, { backgroundColor: colors.primarySoft }]}
          />
        )}
        <View style={styles.info}>
          <View style={styles.titleRow}>
            <AppText variant="cardTitle" numberOfLines={2} style={styles.flex}>
              {listing.title}
            </AppText>
            <StatusPill status={listing.status} />
          </View>
          {meta ? (
            <AppText variant="caption" muted numberOfLines={2}>
              {meta}
            </AppText>
          ) : null}
        </View>
      </View>

      <View style={styles.metaRow}>
        {listing.reference ? (
          <AppText variant="caption" muted>
            {listing.reference}
          </AppText>
        ) : null}
        <View style={styles.iconStat}>
          <Eye size={14} color={colors.textSecondary} />
          <AppText variant="caption" muted>
            {listing.views}
          </AppText>
        </View>
        <View style={styles.iconStat}>
          <MessageSquare size={14} color={colors.textSecondary} />
          <AppText variant="caption" muted>
            {listing.leads}
          </AppText>
        </View>
        {listing.updatedAt ? (
          <AppText variant="caption" muted>
            Updated {listing.updatedAt}
          </AppText>
        ) : null}
        {canView ? (
          <Pressable
            accessibilityRole="link"
            hitSlop={6}
            onPress={() => onView(listing)}
          >
            <AppText variant="label" color={colors.primary}>
              View listing
            </AppText>
          </Pressable>
        ) : null}
      </View>

      {listing.rejectionReason ? (
        <AppText variant="caption" color={colors.danger}>
          {listing.rejectionReason}
        </AppText>
      ) : null}

      <View style={styles.actions}>
        <AppButton
          title="Edit"
          size="sm"
          fullWidth={false}
          disabled={busy}
          onPress={() => onEdit(listing)}
        />
        {listing.actions.map(action => (
          <AppButton
            key={action}
            title={ACTION_LABELS[action]}
            variant="light"
            size="sm"
            fullWidth={false}
            disabled={busy}
            onPress={() => onAction(listing, action)}
          />
        ))}
        <AppButton
          title="Delete"
          icon={Trash2}
          variant="ghost"
          size="sm"
          fullWidth={false}
          disabled={busy}
          onPress={() => onDelete(listing)}
        />
      </View>
    </View>
  );
});
