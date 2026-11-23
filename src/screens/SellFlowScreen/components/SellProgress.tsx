import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { spacing, useAppTheme } from '../../../theme';

type SellProgressProps = {
  step: number;
  total: number;
  style?: StyleProp<ViewStyle>;
};

/** Segmented bar: completed and current steps maroon, the rest sand. */
export function SellProgress({ step, total, style }: SellProgressProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[styles.row, style]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 1, max: total, now: step }}
    >
      {Array.from({ length: total }, (_, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            {
              backgroundColor:
                index < step ? colors.primary : colors.primarySoft,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 2, paddingHorizontal: spacing.md },
  segment: { flex: 1, height: 3, borderRadius: 2 },
});
