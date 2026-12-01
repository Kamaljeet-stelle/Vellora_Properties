import { BadgeCheck } from 'lucide-react-native';
import { memo } from 'react';
import { Image, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AgentChoice } from '../../../types';
import { styles } from './AgentChoiceCard.styles';

/** Small agent card (avatar or initials, name + verified tick, details). */
export const AgentChoiceCard = memo(function AgentChoiceCardBase({
  agent,
}: {
  agent: AgentChoice;
}) {
  const { colors } = useAppTheme();
  const details = [agent.designation, agent.agency, `${agent.listings} listings`]
    .filter(Boolean)
    .join(' · ');
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      {agent.avatar ? (
        <Image source={{ uri: agent.avatar }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, { backgroundColor: colors.primarySoft }]}>
          <AppText variant="label" color={colors.primary}>
            {agent.initials}
          </AppText>
        </View>
      )}
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <AppText variant="label" numberOfLines={1} style={styles.name}>
            {agent.name}
          </AppText>
          {agent.isVerified ? (
            <BadgeCheck size={15} color={colors.primary} />
          ) : null}
        </View>
        <AppText variant="caption" muted numberOfLines={2}>
          {details}
        </AppText>
      </View>
    </View>
  );
});
