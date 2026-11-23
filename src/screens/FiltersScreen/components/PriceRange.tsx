import { ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { ANY_PRICE, PRICE_OPTIONS, priceLabel } from '../data';
import { OptionSheet } from '../../../components';
import { styles } from './PriceRange.styles';

type PriceRangeProps = {
  min?: number;
  max?: number;
  onChangeMin: (value?: number) => void;
  onChangeMax: (value?: number) => void;
};

/** "Min: any ▾" / "Max: any ▾" dropdown buttons backed by an option sheet. */
export function PriceRange({
  min,
  max,
  onChangeMin,
  onChangeMax,
}: PriceRangeProps) {
  const [open, setOpen] = useState<'min' | 'max' | null>(null);
  const toNumber = (value: string) =>
    value === ANY_PRICE ? undefined : Number(value);
  const current = open === 'min' ? min : max;

  return (
    <View style={styles.row}>
      <Dropdown label={priceLabel('Min', min)} onPress={() => setOpen('min')} />
      <Dropdown label={priceLabel('Max', max)} onPress={() => setOpen('max')} />
      <OptionSheet
        visible={open !== null}
        title={open === 'min' ? 'Minimum price' : 'Maximum price'}
        options={PRICE_OPTIONS}
        value={current != null ? String(current) : ANY_PRICE}
        onSelect={value =>
          (open === 'min' ? onChangeMin : onChangeMax)(toNumber(value))
        }
        onClose={() => setOpen(null)}
      />
    </View>
  );
}

function Dropdown({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.dropdown,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <AppText variant="label">{label}</AppText>
      <ChevronDown size={16} color={colors.textPrimary} />
    </Pressable>
  );
}
