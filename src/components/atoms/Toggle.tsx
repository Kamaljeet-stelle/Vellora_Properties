import { Pressable, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../theme';

type ToggleProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label?: string;
};

/** Brand switch: maroon track when on, sand when off. */
export function Toggle({ value, onValueChange, label }: ToggleProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      hitSlop={8}
      onPress={() => onValueChange(!value)}
      style={[
        styles.track,
        { backgroundColor: value ? colors.primary : colors.primarySoft },
      ]}
    >
      <View style={[styles.thumb, value ? styles.on : styles.off]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 50,
    height: 30,
    borderRadius: 15,
    padding: 3,
    justifyContent: 'center',
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  on: { alignSelf: 'flex-end' },
  off: { alignSelf: 'flex-start' },
});
