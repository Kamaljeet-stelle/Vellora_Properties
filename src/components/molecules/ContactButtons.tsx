import { Mail, MessageCircle, Phone } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import type { ContactChannel } from '../../hooks/useContactAgent';
import { radius, useAppTheme } from '../../theme';
import type { Agent } from '../../types';
import { AppButton } from '../atoms';

const hasNumber = (value?: string) =>
  (value ?? '').replace(/\D/g, '').length >= 7;

type ContactButtonsProps = {
  /** Call and WhatsApp are hidden when this agent has no number for them. */
  agent: Agent;
  onPress: (channel: ContactChannel) => void;
  /** icons = small square buttons in cards; full = labelled bottom bar. */
  variant?: 'icons' | 'full';
};

export function ContactButtons({
  agent,
  onPress,
  variant = 'icons',
}: ContactButtonsProps) {
  const { colors } = useAppTheme();
  const canCall = hasNumber(agent.phone);
  const canWhatsApp = hasNumber(agent.whatsapp);
  if (variant === 'full') {
    return (
      <View style={styles.fullRow}>
        <AppButton
          title="Email"
          icon={Mail}
          variant="secondary"
          style={styles.flex}
          onPress={() => onPress('email')}
        />
        {canCall ? (
          <AppButton
            title="Call"
            icon={Phone}
            style={styles.flex}
            onPress={() => onPress('call')}
          />
        ) : null}
        {canWhatsApp ? (
          <AppButton
            title="WhatsApp"
            icon={MessageCircle}
            variant="whatsapp"
            style={styles.flexWide}
            onPress={() => onPress('whatsapp')}
          />
        ) : null}
      </View>
    );
  }
  const items: {
    channel: ContactChannel;
    Icon: typeof Mail;
    bg: string;
    fg: string;
    label: string;
  }[] = [
    {
      channel: 'email',
      Icon: Mail,
      bg: colors.primarySoft,
      fg: colors.primary,
      label: 'Email agent',
    },
    {
      channel: 'call',
      Icon: Phone,
      bg: colors.primarySoft,
      fg: colors.primary,
      label: 'Call agent',
    },
    {
      channel: 'whatsapp',
      Icon: MessageCircle,
      bg: colors.successSoft,
      fg: colors.success,
      label: 'WhatsApp agent',
    },
  ];
  return (
    <View style={styles.iconRow}>
      {items
        .filter(
          ({ channel }) =>
            channel === 'email' || (channel === 'call' ? canCall : canWhatsApp),
        )
        .map(({ channel, Icon, bg, fg, label }) => (
          <Pressable
            key={channel}
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={() => onPress(channel)}
            style={[styles.icon, { backgroundColor: bg }]}
          >
            <Icon size={18} color={fg} strokeWidth={1.6} />
          </Pressable>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fullRow: { flexDirection: 'row', gap: 8 },
  flex: { flex: 1 },
  flexWide: { flex: 1.35 },
  iconRow: { flexDirection: 'row', gap: 8 },
  icon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
