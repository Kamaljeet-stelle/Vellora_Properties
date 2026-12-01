import {
  BellRing,
  Bookmark,
  Search,
  type LucideIcon,
} from 'lucide-react-native';
import { View } from 'react-native';
import { AppButton, AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './SavedSearchesEmpty.styles';

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Search,
    title: 'Search for properties',
    text: 'Pick a location, budget and filters.',
  },
  {
    icon: Bookmark,
    title: 'Tap Save search',
    text: 'Keep that search on your account.',
  },
  {
    icon: BellRing,
    title: 'Get new-property alerts',
    text: 'We tell you when a new listing matches.',
  },
];

type SavedSearchesEmptyProps = { limit: number; onNewSearch: () => void };

/** Empty Saved Searches: one clear CTA plus how alerts work. */
export function SavedSearchesEmpty({
  limit,
  onNewSearch,
}: SavedSearchesEmptyProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.container}>
      <View style={[styles.halo, { backgroundColor: colors.primarySoft }]}>
        <View style={[styles.inner, { backgroundColor: colors.surface }]}>
          <BellRing size={40} color={colors.primary} strokeWidth={1.4} />
        </View>
      </View>
      <AppText variant="sectionTitle" center>
        No saved searches
      </AppText>
      <AppText variant="body" muted center style={styles.message}>
        Run a search and press Save search to get new-property alerts.
      </AppText>
      <AppButton
        title="Start a new search"
        icon={Search}
        fullWidth={false}
        onPress={onNewSearch}
        style={styles.cta}
      />

      <View
        style={[
          styles.steps,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <AppText variant="label" muted style={styles.stepsTitle}>
          HOW ALERTS WORK
        </AppText>
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <View key={step.title} style={styles.step}>
              <View
                style={[styles.stepIcon, { backgroundColor: colors.primarySoft }]}
              >
                <Icon size={18} color={colors.primary} strokeWidth={1.8} />
              </View>
              <View style={styles.stepText}>
                <AppText variant="bodyMedium">
                  {i + 1}. {step.title}
                </AppText>
                <AppText variant="caption" muted>
                  {step.text}
                </AppText>
              </View>
            </View>
          );
        })}
      </View>

      <AppText variant="caption" muted center>
        You can save up to {limit} searches.
      </AppText>
    </View>
  );
}
