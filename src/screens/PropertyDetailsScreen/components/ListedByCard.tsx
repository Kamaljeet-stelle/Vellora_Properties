import { StyleSheet, View } from 'react-native';
import { AgentRow } from '../../../components';
import { radius, spacing, useAppTheme } from '../../../theme';
import type { Agent } from '../../../types';
import { DetailsSection } from './DetailsSection';

type ListedByCardProps = { agent: Agent; onPress: () => void };

export function ListedByCard({ agent, onPress }: ListedByCardProps) {
  const { colors } = useAppTheme();
  return (
    <DetailsSection title="Listed By">
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <AgentRow agent={agent} onPress={onPress} />
      </View>
    </DetailsSection>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
});
