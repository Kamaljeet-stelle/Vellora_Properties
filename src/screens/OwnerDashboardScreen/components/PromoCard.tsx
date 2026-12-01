import { ArrowRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './PromoCard.styles';

type PromoCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  cta: string;
  onPress: () => void;
};

export function PromoCard({ icon: Icon, title, text, cta, onPress }: PromoCardProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.icon, { backgroundColor: colors.primarySoft }]}>
        <Icon size={20} color={colors.primary} strokeWidth={1.8} />
      </View>
      <View style={styles.body}>
        <AppText variant="cardTitle">{title}</AppText>
        <AppText variant="caption" muted>
          {text}
        </AppText>
        <View style={styles.cta}>
          <AppText variant="label" color={colors.primary}>
            {cta}
          </AppText>
          <ArrowRight size={14} color={colors.primary} />
        </View>
      </View>
    </Pressable>
  );
}
