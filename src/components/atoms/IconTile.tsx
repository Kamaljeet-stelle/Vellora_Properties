import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { radius, useAppTheme } from '../../theme';

type IconTileProps = {
  icon: LucideIcon;
  size?: number;
  tone?: 'sand' | 'white';
  style?: StyleProp<ViewStyle>;
};

/** Rounded square holding a line icon (category tiles, list leading icons). */
export function IconTile({
  icon: Icon,
  size = 36,
  tone = 'sand',
  style,
}: IconTileProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.tile,
        {
          width: size,
          height: size,
          backgroundColor:
            tone === 'sand' ? colors.primarySoft : colors.surface,
          borderColor: tone === 'white' ? colors.border : colors.primarySoft,
        },
        style,
      ]}
    >
      <Icon size={size * 0.52} color={colors.primary} strokeWidth={1.6} />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: radius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
