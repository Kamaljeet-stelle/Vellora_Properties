import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useAppTheme } from '../../theme';
import { AppText } from '../atoms';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function SectionHeader({
  title,
  actionLabel = 'See all',
  onAction,
  style,
}: SectionHeaderProps) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, style]}>
      <AppText variant="sectionTitle">{title}</AppText>
      {onAction ? (
        <Pressable hitSlop={8} onPress={onAction}>
          <AppText variant="bodyMedium" color={colors.primary}>
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
