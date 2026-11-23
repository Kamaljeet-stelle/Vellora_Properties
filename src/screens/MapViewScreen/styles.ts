import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  mapWrap: { flex: 1 },
  map: { flex: 1 },
  card: { position: 'absolute', left: spacing.md, right: spacing.md },
  loader: { position: 'absolute', top: spacing.md, alignSelf: 'center' },
});
