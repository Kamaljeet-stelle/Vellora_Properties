import { ArrowUpDown, Bell } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './ResultsBar.styles';

type ResultsBarProps = {
  count: number;
  sortLabel: string;
  onSortPress: () => void;
  onSaveSearch: () => void;
};

/** "24 Properties" + sort button + save-search bell. */
export function ResultsBar({
  count,
  sortLabel,
  onSortPress,
  onSaveSearch,
}: ResultsBarProps) {
  const { colors } = useAppTheme();
  const boxed = { backgroundColor: colors.surface, borderColor: colors.border };
  return (
    <View style={styles.row}>
      <AppText variant="sectionTitle" style={styles.count}>
        {count} {count === 1 ? 'Property' : 'Properties'}
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Sort: ${sortLabel}`}
        onPress={onSortPress}
        style={[styles.sort, boxed]}
      >
        <ArrowUpDown size={16} color={colors.textPrimary} strokeWidth={1.8} />
        <AppText variant="label">{sortLabel}</AppText>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Save search"
        onPress={onSaveSearch}
        style={[styles.bell, boxed]}
      >
        <Bell size={18} color={colors.textPrimary} strokeWidth={1.8} />
      </Pressable>
    </View>
  );
}
