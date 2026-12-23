import { Camera } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ContactChannel } from '../../hooks/useContactAgent';
import { getAgentSync } from '../../services/catalog.services';
import type { Property } from '../../types';
import { colors as brand, radius, spacing, useAppTheme } from '../../theme';
import { formatDistance } from '../../utils/geo';
import { AppText, Badge, PropertyImage } from '../atoms';
import { AgentRow } from './AgentRow';
import { ContactButtons } from './ContactButtons';
import { FavoriteButton } from './FavoriteButton';
import {
  LocationLine,
  Price,
  PropertySpecs,
  rentSuffix,
} from './PropertySpecs';

/** "Dubai Marina · 2.4 km away" on "near me" results. */
function locationText(property: Property): string {
  return [
    property.community,
    property.distanceKm != null ? formatDistance(property.distanceKm) : '',
  ]
    .filter(Boolean)
    .join(' · ');
}

type PropertyCardProps = {
  property: Property;
  /** carousel = Home horizontal card; full = results list with agent row; compact = image-left row. */
  variant?: 'carousel' | 'full' | 'compact';
  saved?: boolean;
  onPress?: (id: string) => void;
  onToggleSave?: (id: string) => void;
  onContact?: (channel: ContactChannel, property: Property) => void;
  width?: number;
};

export const PropertyCard = memo(function PropertyCardBase({
  property,
  variant = 'full',
  saved = false,
  onPress,
  onToggleSave,
  onContact,
  width,
}: PropertyCardProps) {
  const { colors } = useAppTheme();
  const cardStyle = [
    styles.card,
    { backgroundColor: colors.surface, borderColor: colors.border },
  ];

  if (variant === 'compact') {
    return (
      <Pressable
        onPress={() => onPress?.(property.id)}
        style={[cardStyle, styles.compact]}
      >
        <PropertyImage
          uri={property.images[0]}
          style={styles.compactImage}
          iconSize={28}
        />
        <View style={styles.compactBody}>
          <Price
            value={property.price}
            currency={property.currency}
            suffix={rentSuffix(property)}
          />
          <AppText variant="caption" muted numberOfLines={1}>
            {property.title}
          </AppText>
          {/* Narrow column next to the photo: wrap and use the small size. */}
          <PropertySpecs property={property} wrap size="sm" />
          <LocationLine text={locationText(property)} />
        </View>
      </Pressable>
    );
  }

  const agent = variant === 'full' ? getAgentSync(property.agentId) : undefined;
  const imageHeight = variant === 'carousel' ? 140 : 200;

  return (
    <Pressable
      onPress={() => onPress?.(property.id)}
      style={[cardStyle, width ? { width } : null]}
    >
      <View>
        <PropertyImage
          uri={property.images[0]}
          style={[styles.image, { height: imageHeight }]}
          iconSize={40}
        />
        <View style={styles.badges}>
          {variant === 'full' && property.featured ? (
            <Badge label="Featured" tone="featured" />
          ) : null}
          {property.verified ? (
            <Badge label="Verified" tone="verified" />
          ) : null}
          {property.completion === 'off-plan' && variant !== 'full' ? (
            <Badge label="Off-Plan" tone="verified" />
          ) : null}
        </View>
        {onToggleSave ? (
          <FavoriteButton
            active={saved}
            onPress={() => onToggleSave(property.id)}
            size={30}
            style={styles.heart}
          />
        ) : null}
        {variant === 'full' && property.images.length > 1 ? (
          <View style={styles.counter}>
            <Camera size={14} color={brand.white} />
            <AppText variant="tiny" color={brand.white}>
              1/{property.images.length}
            </AppText>
          </View>
        ) : null}
      </View>
      <View style={styles.body}>
        <Price
          value={property.price}
          currency={property.currency}
          suffix={rentSuffix(property)}
        />
        <AppText variant="caption" muted numberOfLines={1}>
          {property.title}
        </AppText>
        <View style={styles.specs}>
          <PropertySpecs property={property} wrap={variant === 'carousel'} />
        </View>
        <LocationLine text={locationText(property)} />
      </View>
      {agent && onContact ? (
        <View style={[styles.agent, { borderTopColor: colors.border }]}>
          <AgentRow
            agent={agent}
            right={
              <ContactButtons
                agent={agent}
                onPress={channel => onContact(channel, property)}
              />
            }
          />
        </View>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: { borderRadius: radius.md, borderWidth: 1, overflow: 'hidden' },
  image: { width: '100%' },
  badges: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    gap: 6,
  },
  heart: { position: 'absolute', top: 8, right: 8 },
  counter: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.xs,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  body: { padding: spacing.sm, gap: 4 },
  specs: { marginVertical: 6 },
  agent: { borderTopWidth: 1, padding: spacing.sm },
  compact: { flexDirection: 'row', padding: 10, gap: 12 },
  compactImage: {
    width: 96,
    height: 96,
    borderRadius: radius.sm,
    alignSelf: 'center',
  },
  compactBody: { flex: 1, minWidth: 0, gap: 3, justifyContent: 'center' },
});
