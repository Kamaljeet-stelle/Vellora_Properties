import { memo, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Chip } from '../atoms';
import { spacing } from '../../theme';
import type { CountedOption } from '../../types';

type StatusTabsProps = {
  /** Count shown on the "All" tab. */
  total: number;
  tabs: CountedOption[];
  value: string;
  onChange: (value: string) => void;
};

/** Horizontal "All (N)" + "Label (count)" filter chips, like the website. */
export const StatusTabs = memo(function StatusTabsBase({
  total,
  tabs,
  value,
  onChange,
}: StatusTabsProps) {
  const scrollRef = useRef<ScrollView>(null);
  // x position of each chip, keyed by tab value ('' = All).
  const [positions, setPositions] = useState<Record<string, number>>({});

  // Keep the selected tab in view, e.g. "Published" opened from a dashboard
  // tile would otherwise sit off-screen on the right.
  const selectedX = positions[value];
  useEffect(() => {
    if (selectedX != null) {
      scrollRef.current?.scrollTo({
        x: Math.max(0, selectedX - spacing.md),
        animated: true,
      });
    }
  }, [selectedX]);

  const items = [{ value: '', label: `All (${total})` }].concat(
    tabs.map(t => ({ value: t.value, label: `${t.label} (${t.count})` })),
  );

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroller}
      contentContainerStyle={styles.row}
      keyboardShouldPersistTaps="handled"
    >
      {items.map(item => (
        <View
          key={item.value || 'all'}
          onLayout={e => {
            const x = e.nativeEvent.layout.x;
            setPositions(p => (p[item.value] === x ? p : { ...p, [item.value]: x }));
          }}
        >
          <Chip
            label={item.label}
            selected={value === item.value}
            onPress={() => onChange(item.value)}
            style={styles.chip}
          />
        </View>
      ))}
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  // A horizontal ScrollView in a column grows to fill the free height and
  // stretches its chips into tall blobs: keep it to its content's height.
  scroller: { flexGrow: 0, flexShrink: 0 },
  row: {
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignItems: 'center',
  },
  chip: { minHeight: 36, borderRadius: 999 },
});
