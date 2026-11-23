import { useColorScheme } from 'react-native';
import { darkPalette, lightPalette, type Palette } from './colors';
import { radius, spacing } from './spacing';
import { typography } from './typography';

export * from './colors';
export * from './spacing';
export * from './typography';
export * from './fonts';
export * from './images';

export type Theme = {
  dark: boolean;
  colors: Palette;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
};

const lightTheme: Theme = {
  dark: false,
  colors: lightPalette,
  spacing,
  radius,
  typography,
};
const darkTheme: Theme = {
  dark: true,
  colors: darkPalette,
  spacing,
  radius,
  typography,
};

/** The Figma design is light-only; set to true to follow the system theme. */
const FOLLOW_SYSTEM_THEME = false;

export function useAppTheme(): Theme {
  const scheme = useColorScheme();
  return FOLLOW_SYSTEM_THEME && scheme === 'dark' ? darkTheme : lightTheme;
}
