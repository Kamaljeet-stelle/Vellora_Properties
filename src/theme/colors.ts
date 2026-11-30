/** Brand values taken from the Welvorra Figma prototype. */
export const colors = {
  primary: '#5E1621',
  primaryDark: '#45101A',
  primaryLight: '#7A2230',
  sand: '#EADBD0',
  sandDark: '#DCC7B8',
  cream: '#FCF6EE',
  creamDeep: '#FBEEDC',

  white: '#FFFFFF',
  black: '#000000',
  ink: '#161314',
  gray: '#6E6767',
  grayLight: '#A39C9A',
  line: '#EFE4DA',

  success: '#1E8E3E',
  successSoft: '#EAF6EC',
  successBorder: '#BFE3C6',
  whatsapp: '#25D366',
  danger: '#C62828',
  dangerSoft: '#FDECEC',
  overlay: 'rgba(22, 19, 20, 0.45)',
} as const;

export type Palette = {
  background: string;
  surface: string;
  surfaceMuted: string;
  primary: string;
  primarySoft: string;
  onPrimary: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  danger: string;
  success: string;
  successSoft: string;
  successBorder: string;
};

export const lightPalette: Palette = {
  background: colors.cream,
  surface: colors.white,
  surfaceMuted: '#F3EBE4',
  primary: colors.primary,
  primarySoft: colors.sand,
  onPrimary: colors.white,
  textPrimary: colors.ink,
  textSecondary: colors.gray,
  textMuted: colors.grayLight,
  border: colors.line,
  danger: colors.danger,
  success: colors.success,
  successSoft: colors.successSoft,
  successBorder: colors.successBorder,
};

export const darkPalette: Palette = {
  background: '#151011',
  surface: '#1F181A',
  surfaceMuted: '#2A2023',
  primary: '#B5404F',
  primarySoft: '#3A2629',
  onPrimary: colors.white,
  textPrimary: '#F4ECE6',
  textSecondary: '#B9ABA6',
  textMuted: '#857874',
  border: '#33282A',
  danger: '#F87171',
  success: '#4ADE80',
  successSoft: '#163020',
  successBorder: '#24563A',
};
