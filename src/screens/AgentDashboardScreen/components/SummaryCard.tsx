import { ArrowRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './SummaryCard.styles';

type SummaryCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  /** Link text; hidden when not given. */
  cta?: string;
  onPress?: () => void;
  /** Soft brand background (verified / get verified cards). */
  highlighted?: boolean;
};

/** Icon + title + text card with an optional arrow link (verification, checklist). */
export function SummaryCard({
  icon: Icon,
  title,
  text,
  cta,
  onPress,
  highlighted,
}: SummaryCardProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: highlighted ? colors.primarySoft : colors.surface,
          borderColor: highlighted ? colors.primarySoft : colors.border,
        },
      ]}
    >
      <View
        style={[
          styles.icon,
          {
            backgroundColor: highlighted ? colors.surface : colors.primarySoft,
          },
        ]}
      >
        <Icon size={20} color={colors.primary} strokeWidth={1.8} />
      </View>
      <View style={styles.body}>
        <AppText variant="cardTitle">{title}</AppText>
        <AppText variant="caption" muted>
          {text}
        </AppText>
        {cta && onPress ? (
          <Pressable
            accessibilityRole="link"
            hitSlop={8}
            onPress={onPress}
            style={styles.cta}
          >
            <AppText variant="label" color={colors.primary}>
              {cta}
            </AppText>
            <ArrowRight size={14} color={colors.primary} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
