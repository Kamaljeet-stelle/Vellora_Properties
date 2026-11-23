import {
  Bath,
  BedDouble,
  House,
  Scaling,
  type LucideIcon,
} from 'lucide-react-native';
import { View } from 'react-native';
import { AppText, LocationLine, Price } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { Property } from '../../../types';
import { buildStats, locationText, type Stat, type StatKey } from '../data';
import { styles } from './PropertySummary.styles';

const STAT_ICONS: Record<StatKey, LucideIcon> = {
  bedrooms: BedDouble,
  bathrooms: Bath,
  area: Scaling,
  type: House,
};

/** Price, title, location and the 2x2 stat tiles. */
export function PropertySummary({ property }: { property: Property }) {
  const stats = buildStats(property);
  return (
    <View>
      <Price value={property.price} currency={property.currency} />
      <AppText variant="cardTitle" style={styles.title}>
        {property.title}
      </AppText>
      <LocationLine text={locationText(property)} />
      <View style={styles.grid}>
        {stats.map(stat => (
          <StatTile key={stat.key} stat={stat} />
        ))}
      </View>
    </View>
  );
}

function StatTile({ stat }: { stat: Stat }) {
  const { colors } = useAppTheme();
  const Icon = STAT_ICONS[stat.key];
  return (
    <View
      style={[
        styles.tile,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <AppText variant="caption" muted>
        {stat.label}
      </AppText>
      <View style={styles.valueRow}>
        <Icon size={18} color={colors.primary} strokeWidth={1.5} />
        <AppText variant="label" numberOfLines={1} style={styles.value}>
          {stat.value}
        </AppText>
      </View>
    </View>
  );
}
