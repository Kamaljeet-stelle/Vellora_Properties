import { useMemo } from 'react';
import { View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { PerformanceRow } from '../../../types';
import { barPercents } from '../data';
import { styles } from './BarList.styles';

type BarListProps = {
  rows: PerformanceRow[];
  emptyText?: string;
};

/** Horizontal bar rows: label, bar scaled to the largest value, value. */
export function BarList({
  rows,
  emptyText = 'Nothing in this period.',
}: BarListProps) {
  const { colors } = useAppTheme();
  const widths = useMemo(() => barPercents(rows), [rows]);

  if (!rows.length) {
    return (
      <AppText variant="caption" muted style={styles.empty}>
        {emptyText}
      </AppText>
    );
  }

  return (
    <View style={styles.list}>
      {rows.map((row, i) => (
        <View key={row.label} style={styles.row}>
          <AppText variant="caption" numberOfLines={1} style={styles.label}>
            {row.label}
          </AppText>
          <View style={[styles.track, { backgroundColor: colors.surfaceMuted }]}>
            <View
              style={[
                styles.bar,
                { width: `${widths[i]}%`, backgroundColor: colors.primary },
              ]}
            />
          </View>
          <AppText variant="label" style={styles.value}>
            {row.value}
          </AppText>
        </View>
      ))}
    </View>
  );
}
