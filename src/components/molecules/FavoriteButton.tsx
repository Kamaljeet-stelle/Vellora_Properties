import { Heart } from 'lucide-react-native';
import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors as brand } from '../../theme';

type FavoriteButtonProps = {
  active: boolean;
  onPress: () => void;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export function FavoriteButton({
  active,
  onPress,
  size = 32,
  style,
}: FavoriteButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={active ? 'Remove from saved' : 'Save property'}
      hitSlop={6}
      onPress={onPress}
      style={[
        styles.btn,
        { width: size, height: size, borderRadius: size / 2 },
        style,
      ]}
    >
      <Heart
        size={size * 0.55}
        color={brand.primary}
        fill={active ? brand.primary : 'transparent'}
        strokeWidth={1.8}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: brand.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
