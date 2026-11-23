import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components';
import { radius, spacing, useAppTheme } from '../../../theme';
import type { InfoRow } from '../data';
import { DetailsSection } from './DetailsSection';

/** "Property information" bordered key/value table. */
export function InfoTable({ rows }: { rows: InfoRow[] }) {
  const { colors } = useAppTheme();
  return (
    <DetailsSection title="Property information">
      <View
        style={[
          styles.table,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        {rows.map((row, index) => (
          <View
            key={row.label}
            style={[
              styles.row,
              index > 0 && styles.divider,
              { borderTopColor: colors.border },
            ]}
          >
            <AppText muted>{row.label}</AppText>
            <AppText variant="label">{row.value}</AppText>
          </View>
        ))}
      </View>
    </DetailsSection>
  );
}

const styles = StyleSheet.create({
  table: { borderWidth: 1, borderRadius: radius.md, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingHorizontal: spacing.md,
  },
  divider: { borderTopWidth: 1 },
});
