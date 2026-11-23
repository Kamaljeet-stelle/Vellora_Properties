import { ChevronRight } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Agent } from '../../types';
import { useAppTheme } from '../../theme';
import { AppText, Avatar } from '../atoms';

type AgentRowProps = {
  agent: Agent;
  onPress?: () => void;
  right?: React.ReactNode;
  avatarSize?: number;
};

/** Avatar + name + agency, with chevron or custom right content. */
export function AgentRow({
  agent,
  onPress,
  right,
  avatarSize = 40,
}: AgentRowProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable disabled={!onPress} onPress={onPress} style={styles.row}>
      <Avatar name={agent.name} size={avatarSize} />
      <View style={styles.text}>
        <AppText variant="cardTitle" numberOfLines={1}>
          {agent.name}
        </AppText>
        <AppText variant="caption" muted numberOfLines={1}>
          {agent.agency}
        </AppText>
      </View>
      {right ??
        (onPress ? (
          <ChevronRight size={20} color={colors.textPrimary} />
        ) : null)}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  text: { flex: 1, gap: 2 },
});
