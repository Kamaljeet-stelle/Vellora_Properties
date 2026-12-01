import { Phone, Trash2 } from 'lucide-react-native';
import { memo } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { AppButton, AppText, StatusPill } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AgentRequest } from '../../../types';
import { styles } from './AgentRequestCard.styles';

type Props = {
  request: AgentRequest;
  withdrawing: boolean;
  disabled: boolean;
  onWithdraw: (request: AgentRequest) => void;
};

export const AgentRequestCard = memo(function AgentRequestCardBase({
  request: r,
  withdrawing,
  disabled,
  onWithdraw,
}: Props) {
  const { colors } = useAppTheme();
  const meta = [r.agentName ?? 'Waiting for a match', r.agentAgency, r.sentAgo]
    .filter(Boolean)
    .join(' · ');
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.top}>
        <View style={styles.flex}>
          <AppText variant="cardTitle">
            {r.propertyTitle ?? 'Property not listed yet'}
          </AppText>
          <AppText variant="caption" muted style={styles.meta}>
            {meta}
          </AppText>
        </View>
        <StatusPill status={r.status} />
      </View>
      {r.message ? <AppText>{r.message}</AppText> : null}
      {r.agentPhone || r.status.value === 'new' ? (
        <View style={styles.actions}>
          {r.agentPhone ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => Linking.openURL(`tel:${r.agentPhone}`)}
              style={styles.link}
            >
              <Phone size={14} color={colors.primary} />
              <AppText variant="label" color={colors.primary}>
                {r.agentPhone}
              </AppText>
            </Pressable>
          ) : null}
          {r.status.value === 'new' ? (
            <AppButton
              title={withdrawing ? 'Withdrawing…' : 'Withdraw'}
              icon={Trash2}
              variant="ghost"
              size="sm"
              fullWidth={false}
              disabled={disabled}
              onPress={() => onWithdraw(r)}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
});
