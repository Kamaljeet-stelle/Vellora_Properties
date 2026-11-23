import { memo } from 'react';
import { View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { formatCompactPrice } from '../../../utils';
import { styles } from './PriceMarker.styles';

type PriceMarkerProps = { price: number; selected: boolean };

/** Price bubble with a small tail; maroon when selected, white otherwise. */
export const PriceMarker = memo(function PriceMarkerBase({
  price,
  selected,
}: PriceMarkerProps) {
  const { colors } = useAppTheme();
  const bg = selected ? colors.primary : colors.surface;
  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.bubble,
          { backgroundColor: bg, borderColor: colors.primary },
        ]}
      >
        <AppText
          variant="label"
          color={selected ? colors.onPrimary : colors.textPrimary}
        >
          {formatCompactPrice(price)}
        </AppText>
      </View>
      <View style={[styles.tail, { backgroundColor: colors.primary }]} />
    </View>
  );
});
