import {
  ChevronLeft,
  MapPinned,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SearchBar } from '../../../components';
import { countActiveFilters } from '../../../services/propertyQuery';
import type { PropertyFilters } from '../../../types';
import { useAppTheme } from '../../../theme';
import {
  getBedsChipLabel,
  getPriceChipLabel,
  getTypeChipLabel,
  isBedsActive,
  isPriceActive,
} from '../data';
import { FilterChip } from './FilterChip';
import { styles } from './ListingsHeader.styles';

type ListingsHeaderProps = {
  filters: PropertyFilters;
  searchLabel: string;
  onBack: () => void;
  onSearchPress: () => void;
  onOpenFilters: () => void;
  onRightPress: () => void;
  rightIcon?: LucideIcon;
  rightLabel?: string;
};

/** Back + search button + map toggle, then the horizontal filter chip row. */
export function ListingsHeader({
  filters,
  searchLabel,
  onBack,
  onSearchPress,
  onOpenFilters,
  onRightPress,
  rightIcon: RightIcon = MapPinned,
  rightLabel = 'Map view',
}: ListingsHeaderProps) {
  const { colors } = useAppTheme();
  const activeCount = countActiveFilters(filters);
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={12}
          onPress={onBack}
        >
          <ChevronLeft size={26} color={colors.textPrimary} strokeWidth={1.8} />
        </Pressable>
        <SearchBar
          value={searchLabel}
          onPress={onSearchPress}
          style={styles.search}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={rightLabel}
          onPress={onRightPress}
          style={[
            styles.square,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <RightIcon size={22} color={colors.primary} strokeWidth={1.6} />
        </Pressable>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        <FilterChip
          label="Filters"
          icon={SlidersHorizontal}
          count={activeCount}
          dropdown={false}
          onPress={onOpenFilters}
        />
        <FilterChip
          label={getTypeChipLabel(filters)}
          active={!!filters.propertyTypes?.length}
          onPress={onOpenFilters}
        />
        <FilterChip
          label={getPriceChipLabel(filters)}
          active={isPriceActive(filters)}
          onPress={onOpenFilters}
        />
        <FilterChip
          label={getBedsChipLabel(filters)}
          active={isBedsActive(filters)}
          onPress={onOpenFilters}
        />
      </ScrollView>
    </View>
  );
}
