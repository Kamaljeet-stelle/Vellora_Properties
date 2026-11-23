import { StyleSheet, View } from 'react-native';
import { colors as brand } from '../../theme';
import { getInitials } from '../../utils';
import { AppText } from './AppText';

type AvatarProps = { name: string; size?: number };

export function Avatar({ name, size = 40 }: AvatarProps) {
  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <AppText
        color={brand.white}
        style={{ fontSize: size * 0.38, lineHeight: size * 0.46 }}
        variant="bodyMedium"
      >
        {getInitials(name)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
