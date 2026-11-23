import { View } from 'react-native';
import { Chip } from '../../../components';
import type { Option } from '../data';
import { styles } from './ChipGroup.styles';

type ChipGroupProps<T extends string | number> = {
  options: Option<T>[];
  selected: T[] | undefined;
  onToggle: (value: T) => void;
};

/** Wrapping multi-select chip set (types, bedrooms, amenities). */
export function ChipGroup<T extends string | number>({
  options,
  selected,
  onToggle,
}: ChipGroupProps<T>) {
  return (
    <View style={styles.wrap}>
      {options.map(option => (
        <Chip
          key={String(option.value)}
          label={option.label}
          selected={!!selected?.includes(option.value)}
          onPress={() => onToggle(option.value)}
        />
      ))}
    </View>
  );
}
