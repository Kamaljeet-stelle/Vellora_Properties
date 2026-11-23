import { ChevronRight, Search, X } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, IconTile } from '../../../components';
import type { SavedSearch } from '../../../store/slices/savedSlice';
import { radius, spacing, useAppTheme } from '../../../theme';
import { timeAgo } from '../../../utils';

type SavedSearchRowProps = {
  search: SavedSearch;
  onPress: (search: SavedSearch) => void;
  onRemove: (id: string) => void;
};

export const SavedSearchRow = memo(function SavedSearchRowBase({
  search,
  onPress,
  onRemove,
}: SavedSearchRowProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      onPress={() => onPress(search)}
      style={[
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <IconTile icon={Search} size={40} />
      <View style={styles.text}>
        <AppText variant="bodyMedium" numberOfLines={2}>
          {search.label}
        </AppText>
        <AppText variant="caption" color={colors.primary}>
          Saved {timeAgo(search.createdAt)}
        </AppText>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${search.label}`}
        hitSlop={10}
        onPress={() => onRemove(search.id)}
      >
        <X size={18} color={colors.textSecondary} />
      </Pressable>
      <ChevronRight size={18} color={colors.primary} strokeWidth={2.2} />
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  text: { flex: 1, gap: 2 },
});
