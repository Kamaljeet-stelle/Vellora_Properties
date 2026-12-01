import { Plus } from 'lucide-react-native';
import { View } from 'react-native';
import { AppButton, AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './SearchesSummary.styles';

type SearchesSummaryProps = {
  count: number;
  limit: number;
  onNewSearch: () => void;
};

/** Header card when searches exist: "N of LIMIT saved", usage bar, New search. */
export function SearchesSummary({
  count,
  limit,
  onNewSearch,
}: SearchesSummaryProps) {
  const { colors } = useAppTheme();
  const used = limit > 0 ? Math.min(count / limit, 1) : 0;
  const full = count >= limit;
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.text}>
          <AppText variant="cardTitle">
            {count} of {limit} saved
          </AppText>
          <AppText variant="caption" muted>
            {full
              ? 'Limit reached. Delete a search to save a new one.'
              : 'Alerts arrive when a new listing matches.'}
          </AppText>
        </View>
        <AppButton
          title="New search"
          icon={Plus}
          variant="outline"
          size="sm"
          fullWidth={false}
          disabled={full}
          onPress={onNewSearch}
        />
      </View>
      <View
        style={[styles.track, { backgroundColor: colors.surfaceMuted }]}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: limit, now: count }}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${used * 100}%`,
              backgroundColor: full ? colors.danger : colors.primary,
            },
          ]}
        />
      </View>
    </View>
  );
}
