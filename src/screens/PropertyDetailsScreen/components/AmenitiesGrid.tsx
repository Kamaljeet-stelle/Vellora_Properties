import { Check } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components';
import { radius, spacing, useAppTheme } from '../../../theme';
import { DetailsSection } from './DetailsSection';

/** Two-column grid of bordered pills with a maroon check. */
export function AmenitiesGrid({ amenities }: { amenities: string[] }) {
  const { colors } = useAppTheme();
  if (amenities.length === 0) {
    return null;
  }
  return (
    <DetailsSection title="Amenities">
      <View style={styles.grid}>
        {amenities.map(amenity => (
          <View
            key={amenity}
            style={[
              styles.pill,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Check size={16} color={colors.primary} strokeWidth={2} />
            <AppText numberOfLines={1} style={styles.label}>
              {amenity}
            </AppText>
          </View>
        ))}
      </View>
    </DetailsSection>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  pill: {
    flexGrow: 1,
    flexBasis: '45%',
    maxWidth: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.sm,
  },
  label: { flexShrink: 1 },
});
