import { StyleSheet } from 'react-native';
import { AppText } from '../../../components';

/** Muted helper line under a field. */
export function TextHint({ text }: { text: string }) {
  return (
    <AppText variant="caption" muted style={styles.hint}>
      {text}
    </AppText>
  );
}

const styles = StyleSheet.create({ hint: { marginTop: 6 } });
