import { fonts } from './fonts';

export const typography = {
  display: { fontFamily: fonts.medium, fontSize: 32, lineHeight: 38 },
  screenTitle: { fontFamily: fonts.medium, fontSize: 26, lineHeight: 32 },
  headerTitle: { fontFamily: fonts.medium, fontSize: 18, lineHeight: 24 },
  sectionTitle: { fontFamily: fonts.medium, fontSize: 20, lineHeight: 26 },
  cardTitle: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 21 },
  price: { fontFamily: fonts.semibold, fontSize: 18, lineHeight: 22 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 21 },
  bodyMedium: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 21 },
  label: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 18 },
  caption: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 17 },
  tiny: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 14 },
} as const;

export type TypographyVariant = keyof typeof typography;
