import { View } from 'react-native';

import { styles } from './PagerDots.styles';

type PagerDotsProps = { count: number; index: number };

/** Active page = elongated sand pill, others = small translucent dots. */
export function PagerDots({ count, index }: PagerDotsProps) {
  return (
    <View
      style={styles.row}
      accessibilityLabel={`Page ${index + 1} of ${count}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={[styles.dot, i === index ? styles.active : styles.inactive]}
        />
      ))}
    </View>
  );
}
