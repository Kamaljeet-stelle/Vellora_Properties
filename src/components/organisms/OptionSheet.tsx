import { Check } from 'lucide-react-native';
import { useCallback } from 'react';
import { FlatList, Pressable, type ListRenderItemInfo } from 'react-native';
import { AppText } from '../atoms';
import { BottomSheet } from './BottomSheet';
import { useAppTheme } from '../../theme';
import { styles } from './OptionSheet.styles';

export type SheetOption<T extends string = string> = {
  value: T;
  label: string;
};

type OptionSheetProps<T extends string> = {
  visible: boolean;
  title: string;
  options: SheetOption<T>[];
  value?: T;
  onSelect: (value: T) => void;
  onClose: () => void;
};

/** Single-choice list in a bottom sheet (price picker, sort order). */
export function OptionSheet<T extends string>({
  visible,
  title,
  options,
  value,
  onSelect,
  onClose,
}: OptionSheetProps<T>) {
  const { colors } = useAppTheme();

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<SheetOption<T>>) => {
      const active = item.value === value;
      return (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: active }}
          onPress={() => {
            onSelect(item.value);
            onClose();
          }}
          style={[styles.row, { borderBottomColor: colors.border }]}
        >
          <AppText
            color={active ? colors.primary : colors.textPrimary}
            style={styles.label}
          >
            {item.label}
          </AppText>
          {active ? <Check size={18} color={colors.primary} /> : null}
        </Pressable>
      );
    },
    [colors, onClose, onSelect, value],
  );

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={title}
      maxHeight="70%"
    >
      <FlatList
        data={options}
        keyExtractor={item => item.value}
        renderItem={renderItem}
      />
    </BottomSheet>
  );
}
