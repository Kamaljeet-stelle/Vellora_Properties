import { View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '../atoms';
import { useAppTheme } from '../../theme';
import { styles } from './OrDivider.styles';

/** Thin line — OR — thin line. */
export function OrDivider({ style }: { style?: StyleProp<ViewStyle> }) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, style]}>
      <View style={[styles.line, { backgroundColor: colors.border }]} />
      <AppText variant="caption">OR</AppText>
      <View style={[styles.line, { backgroundColor: colors.border }]} />
    </View>
  );
}
