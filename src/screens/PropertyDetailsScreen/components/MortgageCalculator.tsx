import { useMemo, useState, type ReactNode } from 'react';
import { Image, View } from 'react-native';
import { AppText } from '../../../components';
import { colors as brand, remoteImages, useAppTheme } from '../../../theme';
import { formatCompactPrice, formatNumber } from '../../../utils';
import {
  computeMortgage,
  formatDownPayment,
  formatPercent,
  MORTGAGE_DEFAULTS,
  MORTGAGE_LIMITS,
  type MortgageInputs,
} from '../data';
import { DetailsSection } from './DetailsSection';
import { styles } from './MortgageCalculator.styles';
import { Slider } from './Slider';

type MortgageCalculatorProps = { price: number; currency: string };

export function MortgageCalculator({
  price,
  currency,
}: MortgageCalculatorProps) {
  const [inputs, setInputs] = useState<MortgageInputs>(MORTGAGE_DEFAULTS);
  const result = useMemo(() => computeMortgage(price, inputs), [price, inputs]);

  const set = (key: keyof MortgageInputs) => (value: number) =>
    setInputs(prev => ({ ...prev, [key]: value }));

  const downText = formatDownPayment(
    inputs.downPct,
    result.downAmount,
    currency,
  );
  const yearsText = `${inputs.years} years`;
  const rateText = formatPercent(inputs.rate);

  return (
    <DetailsSection title="Mortgage Calculator">
      <SliderRow label="Down payment" valueText={downText}>
        <Slider
          {...MORTGAGE_LIMITS.downPct}
          value={inputs.downPct}
          onChange={set('downPct')}
          accessibilityLabel="Down payment"
          accessibilityValueText={downText}
        />
      </SliderRow>
      <SliderRow label="Loan term" valueText={yearsText}>
        <Slider
          {...MORTGAGE_LIMITS.years}
          value={inputs.years}
          onChange={set('years')}
          accessibilityLabel="Loan term"
          accessibilityValueText={yearsText}
        />
      </SliderRow>
      <SliderRow label="Interest rate" valueText={rateText}>
        <Slider
          {...MORTGAGE_LIMITS.rate}
          value={inputs.rate}
          onChange={set('rate')}
          accessibilityLabel="Interest rate"
          accessibilityValueText={rateText}
        />
      </SliderRow>
      <View style={[styles.card, { backgroundColor: brand.primaryDark }]}>
        <Image
          source={{ uri: remoteImages.estimateBanner }}
          style={styles.banner}
          resizeMode="cover"
        />
        <View style={styles.cardBody}>
          <AppText variant="headerTitle" color={brand.white}>
            Estimated Monthly
          </AppText>
          <AppText
            variant="screenTitle"
            color={brand.white}
            style={styles.amount}
          >
            {currency} {formatNumber(result.monthly)}
          </AppText>
          <AppText variant="caption" color={brand.sand}>
            Loan {currency} {formatCompactPrice(result.loan)} · Estimate only
          </AppText>
        </View>
      </View>
    </DetailsSection>
  );
}

type SliderRowProps = {
  label: string;
  valueText: string;
  children: ReactNode;
};

function SliderRow({ label, valueText, children }: SliderRowProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.row}>
      <View style={styles.rowHeader}>
        <AppText>{label}</AppText>
        <AppText variant="caption" color={colors.textSecondary}>
          {valueText}
        </AppText>
      </View>
      {children}
    </View>
  );
}
