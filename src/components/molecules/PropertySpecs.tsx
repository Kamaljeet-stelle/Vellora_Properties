import { Bath, BedDouble, MapPin, Scaling } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import type { Property } from '../../types';
import { useAppTheme } from '../../theme';
import { formatCompactPrice, formatNumber } from '../../utils';
import { AppText } from '../atoms';

/** "4 Beds · 5 Baths · 4,200 sq ft" row with line icons. */
export function PropertySpecs({
  property,
  wrap = false,
}: {
  property: Property;
  wrap?: boolean;
}) {
  const { colors } = useAppTheme();
  const icon = { size: 17, color: colors.primary, strokeWidth: 1.5 };
  return (
    <View style={[styles.row, wrap && styles.wrap]}>
      {property.bedrooms != null ? (
        <View style={styles.item}>
          <BedDouble {...icon} />
          <AppText variant="label">{property.bedrooms} Beds</AppText>
        </View>
      ) : null}
      {property.bathrooms != null ? (
        <View style={styles.item}>
          <Bath {...icon} />
          <AppText variant="label">{property.bathrooms} Baths</AppText>
        </View>
      ) : null}
      {property.areaSqft != null ? (
        <View style={styles.item}>
          <Scaling {...icon} />
          <AppText variant="label">
            {formatNumber(property.areaSqft)} sq ft
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

export function LocationLine({ text }: { text: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.item}>
      <MapPin size={17} color={colors.textPrimary} strokeWidth={1.5} />
      <AppText variant="caption" muted numberOfLines={1} style={styles.flex}>
        {text}
      </AppText>
    </View>
  );
}

/**
 * "AED 1,240,000" — small currency label + large amount on a shared baseline.
 * Siblings in a row (not nested Text) so the amount keeps its own line height
 * and is never clipped by the smaller label's line box.
 */
export function Price({
  value,
  currency = 'AED',
  prefix,
  suffix,
  compact = false,
}: {
  value: number;
  currency?: string;
  prefix?: string;
  /** e.g. "/ yr" for rentals */
  suffix?: string;
  /** 1650000 -> "1.65M" */
  compact?: boolean;
}) {
  return (
    <View style={styles.price}>
      <AppText variant="caption" muted>
        {prefix ? `${prefix} ` : ''}
        {currency}
      </AppText>
      <AppText variant="price">
        {compact ? formatCompactPrice(value) : formatNumber(value)}
      </AppText>
      {suffix ? (
        <AppText variant="caption" muted>
          {suffix}
        </AppText>
      ) : null}
    </View>
  );
}

/** "AED 240,000 / yr" -> "/ yr"; undefined for sale prices. */
export function rentSuffix(property: Property): string | undefined {
  return property.priceLabel?.match(/\/\s*[a-z]+\s*$/i)?.[0];
}

const styles = StyleSheet.create({
  price: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  row: { flexDirection: 'row', alignItems: 'center', columnGap: 14, rowGap: 6 },
  wrap: { flexWrap: 'wrap' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  flex: { flexShrink: 1 },
});
