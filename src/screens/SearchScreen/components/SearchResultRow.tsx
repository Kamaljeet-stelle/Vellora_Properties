import { Building2, History, MapPin } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, IconTile } from '../../../components';
import { useAppTheme } from '../../../theme';
import { locationSubtitle, type SearchRow } from '../data';
import { styles } from './SearchResultRow.styles';

type SearchResultRowProps = {
  row: SearchRow;
  onPress: (row: SearchRow) => void;
};

export const SearchResultRow = memo(function SearchResultRowBase({
  row,
  onPress,
}: SearchResultRowProps) {
  const { colors } = useAppTheme();
  const isRecent = row.kind === 'recent';
  const icon = isRecent
    ? History
    : row.location.kind === 'city'
    ? Building2
    : MapPin;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(row)}
      style={({ pressed }) => [
        styles.row,
        pressed && { backgroundColor: colors.surfaceMuted },
      ]}
    >
      <IconTile icon={icon} size={32} />
      {isRecent ? (
        <AppText variant="caption" muted numberOfLines={1} style={styles.text}>
          {row.term}
        </AppText>
      ) : (
        <>
          <View style={styles.text}>
            <AppText variant="label" numberOfLines={1}>
              {row.location.name}
            </AppText>
            <AppText variant="caption" muted numberOfLines={1}>
              {locationSubtitle(row.location)}
            </AppText>
          </View>
          {row.location.count != null ? (
            <AppText variant="caption" muted>
              {row.location.count}
            </AppText>
          ) : null}
        </>
      )}
    </Pressable>
  );
});
