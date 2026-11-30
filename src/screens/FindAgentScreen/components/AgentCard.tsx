import { ChevronRight } from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Avatar, Badge } from '../../../components';
import { radius, spacing, useAppTheme } from '../../../theme';
import type { Agent } from '../../../types';

type AgentCardProps = { agent: Agent; onPress: (agent: Agent) => void };

/** Bordered agent row: avatar, name, agency, chevron and stat pills. */
export const AgentCard = memo(function AgentCardBase({
  agent,
  onPress,
}: AgentCardProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${agent.name}, ${agent.agency}`}
      onPress={() => onPress(agent)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && { backgroundColor: colors.surfaceMuted },
      ]}
    >
      <Avatar name={agent.name} size={40} />
      <View style={styles.body}>
        <View style={styles.header}>
          <View style={styles.text}>
            <AppText variant="cardTitle" numberOfLines={1}>
              {agent.name}
            </AppText>
            <AppText variant="caption" muted numberOfLines={1}>
              {agent.agency}
            </AppText>
          </View>
          <ChevronRight size={20} color={colors.textPrimary} />
        </View>
        <View style={styles.pills}>
          <Badge label={`${agent.forSale} for sale`} tone="sand" size="md" />
          {agent.yearsExperience > 0 ? (
            <Badge
              label={`${agent.yearsExperience} yrs`}
              tone="outline"
              size="md"
            />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  body: { flex: 1, gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  text: { flex: 1, gap: 2 },
  pills: { flexDirection: 'row', gap: spacing.xs },
});
