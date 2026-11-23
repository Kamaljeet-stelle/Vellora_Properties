import { useId } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { styles } from './GradientOverlay.styles';

export type GradientStop = { offset: number; color: string; opacity: number };

type GradientOverlayProps = {
  stops: GradientStop[];
  /** vertical = top -> bottom (default); horizontal = left -> right. */
  direction?: 'vertical' | 'horizontal';
  style?: StyleProp<ViewStyle>;
};

/** Absolute-fill SVG gradient used over photos (splash, onboarding, tiles). */
export function GradientOverlay({
  stops,
  direction = 'vertical',
  style,
}: GradientOverlayProps) {
  const id = `grad${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const horizontal = direction === 'horizontal';
  return (
    <View style={[styles.fill, style]}>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient
            id={id}
            x1="0"
            y1="0"
            x2={horizontal ? '1' : '0'}
            y2={horizontal ? '0' : '1'}
          >
            {stops.map(stop => (
              <Stop
                key={`${stop.offset}`}
                offset={stop.offset}
                stopColor={stop.color}
                stopOpacity={stop.opacity}
              />
            ))}
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
