import { StyleSheet } from 'react-native';
import { fonts, radius } from '../../theme';

export const styles = StyleSheet.create({
  glyph: {
    width: 20,
    height: 20,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphText: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 18 },
});
