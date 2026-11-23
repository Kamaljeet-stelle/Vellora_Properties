import { ArrowRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AppText, IconTile } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './QuickLinks.styles';

export type QuickLink = {
  key: string;
  label: string;
  icon: LucideIcon;
  onPress: () => void;
};

/** Bordered card of shortcut rows with sand icon tiles and → arrows. */
export function QuickLinks({ links }: { links: QuickLink[] }) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.group,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      {links.map((link, index) => (
        <Pressable
          key={link.key}
          accessibilityRole="button"
          onPress={link.onPress}
          style={({ pressed }) => [
            styles.row,
            index > 0 && { borderTopWidth: 1, borderTopColor: colors.border },
            pressed && { backgroundColor: colors.surfaceMuted },
          ]}
        >
          <IconTile icon={link.icon} size={30} />
          <AppText style={styles.label}>{link.label}</AppText>
          <ArrowRight size={18} color={colors.primary} strokeWidth={1.8} />
        </Pressable>
      ))}
    </View>
  );
}
