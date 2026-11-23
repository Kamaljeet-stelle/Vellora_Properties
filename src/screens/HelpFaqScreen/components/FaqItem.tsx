import { ChevronRight } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components';
import type { Faq } from '../../../types';
import { radius, spacing, useAppTheme } from '../../../theme';

type FaqItemProps = { faq: Faq; open: boolean; onToggle: (id: string) => void };

export const FaqItem = memo(function FaqItemBase({
  faq,
  open,
  onToggle,
}: FaqItemProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      onPress={() => onToggle(faq.id)}
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.header}>
        <AppText style={styles.question}>{faq.question}</AppText>
        <ChevronRight
          size={18}
          color={colors.primary}
          strokeWidth={2.2}
          style={open ? styles.chevronOpen : undefined}
        />
      </View>
      {open ? (
        <AppText variant="caption" muted style={styles.answer}>
          {faq.answer}
        </AppText>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: radius.sm, padding: spacing.sm },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  question: { flex: 1 },
  chevronOpen: { transform: [{ rotate: '90deg' }] },
  answer: { marginTop: spacing.xs },
});
