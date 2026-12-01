import { Check } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  useWindowDimensions,
  type ListRenderItemInfo,
} from 'react-native';
import { AppText } from '../atoms';
import { SearchBar } from '../molecules';
import { BottomSheet } from './BottomSheet';
import type { SheetOption } from './OptionSheet';
import { useAppTheme } from '../../theme';
import { styles } from './SelectSheet.styles';

/** Lists longer than this get a search box (locations, projects, agents). */
const SEARCH_THRESHOLD = 12;

type SelectSheetProps = {
  visible: boolean;
  title: string;
  options: SheetOption[];
  value?: string;
  searchPlaceholder?: string;
  onSelect: (value: string) => void;
  onClose: () => void;
};

/** Single-choice bottom sheet with an optional search box for long lists. */
export function SelectSheet({
  visible,
  title,
  options,
  value,
  searchPlaceholder = 'Search',
  onSelect,
  onClose,
}: SelectSheetProps) {
  const { colors } = useAppTheme();
  const { height } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const searchable = options.length > SEARCH_THRESHOLD;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? options.filter(o => o.label.toLowerCase().includes(q))
      : options;
  }, [options, query]);

  const close = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<SheetOption>) => {
      const active = item.value === (value ?? '');
      return (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: active }}
          onPress={() => {
            onSelect(item.value);
            close();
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
    [close, colors, onSelect, value],
  );

  return (
    <BottomSheet visible={visible} onClose={close} title={title}>
      {searchable ? (
        <SearchBar
          placeholder={searchPlaceholder}
          value={query}
          onChangeText={setQuery}
          style={styles.search}
        />
      ) : null}
      <FlatList
        data={filtered}
        keyExtractor={item => item.value || '__empty'}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={20}
        style={searchable ? { height: height * 0.55 } : undefined}
        ListEmptyComponent={
          <AppText muted center style={styles.empty}>
            No matches
          </AppText>
        }
      />
    </BottomSheet>
  );
}
