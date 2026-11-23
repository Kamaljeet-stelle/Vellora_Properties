import { Pencil } from 'lucide-react-native';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, PropertyCard } from '../../../components';
import type { SellDraft } from '../../../types';
import { radius, spacing, useAppTheme } from '../../../theme';
import { draftToPreview, reviewRows } from '../data';
import { stepStyles } from './Step.styles';

type StepReviewProps = { draft: SellDraft; onEdit: (step: number) => void };

export function StepReview({ draft, onEdit }: StepReviewProps) {
  const { colors } = useAppTheme();
  const preview = useMemo(() => draftToPreview(draft), [draft]);
  const rows = useMemo(() => reviewRows(draft), [draft]);

  return (
    <View style={stepStyles.container}>
      <AppText variant="headerTitle" style={stepStyles.heading}>
        Review Your Listing
      </AppText>
      <PropertyCard property={preview} variant="full" />
      <AppText variant="cardTitle">Property information</AppText>
      <View
        style={[
          styles.table,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        {rows.map((row, index) => (
          <View
            key={row.key}
            style={[
              styles.row,
              index > 0 && [styles.divider, { borderTopColor: colors.border }],
            ]}
          >
            <AppText variant="caption" muted style={styles.label}>
              {row.label}
            </AppText>
            <AppText variant="label" numberOfLines={1} style={styles.value}>
              {row.value}
            </AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Edit ${row.label.toLowerCase()}`}
              hitSlop={10}
              onPress={() => onEdit(row.step)}
            >
              <Pencil size={16} color={colors.primary} strokeWidth={1.8} />
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  table: { borderWidth: 1, borderRadius: radius.md, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 46,
    paddingHorizontal: spacing.sm,
  },
  divider: { borderTopWidth: 1 },
  label: { width: 84 },
  value: { flex: 1, textAlign: 'right' },
});
