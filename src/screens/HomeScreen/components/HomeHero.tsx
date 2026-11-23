import { View } from 'react-native';
import { AppText, SearchBar, SegmentedControl } from '../../../components';

import { greeting } from '../../../utils';
import { MARKET_SEGMENTS, type MarketSegment } from '../data';
import { styles } from './HomeHero.styles';

type HomeHeroProps = {
  segment: MarketSegment;
  onSegmentChange: (segment: MarketSegment) => void;
  onSearchPress: () => void;
  onFilterPress: () => void;
};

/** Greeting, headline, Buy / New Projects / Commercial switch and search bar. */
export function HomeHero({
  segment,
  onSegmentChange,
  onSearchPress,
  onFilterPress,
}: HomeHeroProps) {
  return (
    <View style={styles.container}>
      <View>
        <AppText variant="sectionTitle" muted>
          {greeting()}
        </AppText>
        <AppText variant="display">Find Your Next Home</AppText>
      </View>
      <SegmentedControl
        options={MARKET_SEGMENTS}
        value={segment}
        onChange={onSegmentChange}
      />
      <SearchBar onPress={onSearchPress} onFilterPress={onFilterPress} />
    </View>
  );
}
