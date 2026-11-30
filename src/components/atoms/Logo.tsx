import {
  Platform,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Svg, {
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { colors as brand } from '../../theme';

/** Serif wordmark face: Didot on iOS, the system serif on Android. */
const WORDMARK_FONT = Platform.select({ ios: 'Didot', default: 'serif' });
/** Android's serif runs wider than Didot; textLength pins the width on both. */
const WORDMARK_SIZE = Platform.select({ ios: 50, default: 46 });
const ROSE = '#B9737C';
const BERRY = '#8B2F3C';
const TAUPE = '#9C857E';

type LogoProps = {
  /** Container size; the artwork scales to fit (aspect 300 × 96). */
  style?: StyleProp<ViewStyle>;
  /** "light" draws the wordmark in white for dark photo backgrounds. */
  tone?: 'brand' | 'light';
};

/**
 * Vector Welvorra Properties logo — sharp at any size and density,
 * unlike the original low-resolution PNG.
 */
export function Logo({ style, tone = 'brand' }: LogoProps) {
  const ink = tone === 'light' ? brand.white : brand.primary;
  const sub = tone === 'light' ? brand.white : TAUPE;
  return (
    <View
      style={[styles.box, style]}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Welvorra Properties"
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 300 96"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Towers */}
        <Polygon points="16,40 28,35 28,68 16,68" fill={ROSE} />
        <Polygon points="28,26 42,19 42,68 28,68" fill={BERRY} />
        <Polygon points="42,12 58,4 58,68 42,68" fill={brand.primary} />
        <Rect
          x="47"
          y="16"
          width="3"
          height="5"
          fill={brand.white}
          opacity={0.5}
        />
        <Rect
          x="47"
          y="26"
          width="3"
          height="5"
          fill={brand.white}
          opacity={0.5}
        />
        <Rect
          x="33"
          y="32"
          width="3"
          height="5"
          fill={brand.white}
          opacity={0.45}
        />

        {/* House roof + body in front of the towers */}
        <Path
          d="M8 72 L40 44 L72 72"
          stroke={brand.white}
          strokeWidth={9}
          fill="none"
          strokeLinejoin="round"
        />
        <Path
          d="M8 72 L40 44 L72 72"
          stroke={ink}
          strokeWidth={4.5}
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <Rect x="33" y="58" width="14" height="14" fill={ink} />
        <Rect x="37.5" y="62" width="2.2" height="2.2" fill={brand.white} />
        <Rect x="40.6" y="62" width="2.2" height="2.2" fill={brand.white} />
        <Rect x="37.5" y="65.1" width="2.2" height="2.2" fill={brand.white} />
        <Rect x="40.6" y="65.1" width="2.2" height="2.2" fill={brand.white} />

        {/* Swoosh */}
        <Path
          d="M2 80 Q 46 66 98 76"
          stroke={ROSE}
          strokeWidth={2.4}
          fill="none"
          strokeLinecap="round"
        />

        {/* Wordmark */}
        <SvgText
          x="84"
          y="62"
          fill={ink}
          fontFamily={WORDMARK_FONT}
          fontSize={WORDMARK_SIZE}
          fontWeight="700"
          letterSpacing="-1"
          textLength="198"
          lengthAdjust="spacingAndGlyphs"
        >
          Welvorra
        </SvgText>
        <Line x1="92" y1="80" x2="118" y2="80" stroke={sub} strokeWidth={1} />
        <SvgText
          x="182"
          y="84"
          fill={sub}
          fontFamily={WORDMARK_FONT}
          fontSize="11"
          letterSpacing="4"
          textAnchor="middle"
        >
          PROPERTIES
        </SvgText>
        <Line x1="246" y1="80" x2="272" y2="80" stroke={sub} strokeWidth={1} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: 150, height: 48 },
});
