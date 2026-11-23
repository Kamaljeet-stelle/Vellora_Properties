import { useEffect, useMemo, useRef, useState } from 'react';
import {
  PanResponder,
  View,
  type AccessibilityActionEvent,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useAppTheme } from '../../../theme';
import { styles, THUMB_SIZE } from './Slider.styles';

type SliderProps = {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  accessibilityLabel: string;
  accessibilityValueText?: string;
  style?: StyleProp<ViewStyle>;
};

function snap(raw: number, min: number, max: number, step: number) {
  const decimals = (String(step).split('.')[1] ?? '').length;
  const stepped = min + Math.round((raw - min) / step) * step;
  return Number(Math.min(max, Math.max(min, stepped)).toFixed(decimals));
}

/** Brand slider: sand track, maroon fill and thumb. Drag or tap to set. */
export function Slider({
  value,
  min,
  max,
  step,
  onChange,
  accessibilityLabel,
  accessibilityValueText,
  style,
}: SliderProps) {
  const { colors } = useAppTheme();
  const [width, setWidth] = useState(0);
  const latest = useRef({ width, min, max, step, onChange, value });
  const startX = useRef(0);

  useEffect(() => {
    latest.current = { width, min, max, step, onChange, value };
  }, [width, min, max, step, onChange, value]);

  const responder = useMemo(() => {
    const update = (x: number) => {
      const s = latest.current;
      if (s.width <= 0) {
        return;
      }
      const ratio = Math.min(1, Math.max(0, x / s.width));
      const next = snap(s.min + ratio * (s.max - s.min), s.min, s.max, s.step);
      if (next !== s.value) {
        s.value = next;
        s.onChange(next);
      }
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: event => {
        startX.current = event.nativeEvent.locationX;
        update(startX.current);
      },
      onPanResponderMove: (_, gesture) => update(startX.current + gesture.dx),
    });
  }, []);

  const ratio = max > min ? (value - min) / (max - min) : 0;
  const fillWidth = ratio * width;
  const thumbLeft = Math.min(
    Math.max(0, fillWidth - THUMB_SIZE / 2),
    Math.max(0, width - THUMB_SIZE),
  );

  const onLayout = (event: LayoutChangeEvent) =>
    setWidth(event.nativeEvent.layout.width);

  const onAccessibilityAction = (event: AccessibilityActionEvent) => {
    const delta = event.nativeEvent.actionName === 'increment' ? step : -step;
    onChange(snap(value + delta, min, max, step));
  };

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{
        min,
        max,
        now: value,
        text: accessibilityValueText,
      }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={onAccessibilityAction}
      onLayout={onLayout}
      style={[styles.container, style]}
      {...responder.panHandlers}
    >
      <View
        pointerEvents="none"
        style={[styles.track, { backgroundColor: colors.primarySoft }]}
      >
        <View
          style={[
            styles.fill,
            { width: fillWidth, backgroundColor: colors.primary },
          ]}
        />
      </View>
      <View
        pointerEvents="none"
        style={[
          styles.thumb,
          { left: thumbLeft, backgroundColor: colors.primary },
        ]}
      />
    </View>
  );
}
