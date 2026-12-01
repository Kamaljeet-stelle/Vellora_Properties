import { CircleAlert, CircleCheck, Info } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getApiErrorMessage } from '../../services/apiError';
import { colors as brand, radius, spacing, useAppTheme } from '../../theme';
import { AppText } from '../atoms';

export type ToastType = 'error' | 'success' | 'info';

type ToastRequest = {
  id: number;
  type: ToastType;
  title?: string;
  message: string;
};

const VISIBLE_MS = 3500;
const ANIM_MS = 220;

const queue: ToastRequest[] = [];
let nextId = 1;
let notify: (() => void) | null = null;

/** Imperative toast, usable from anywhere (screens, hooks, services). */
export function showToast(
  message: string,
  options: { type?: ToastType; title?: string } = {},
) {
  const text = message.trim();
  if (!text) {
    return;
  }
  // Same message already waiting: don't stack duplicates (e.g. double taps).
  if (queue.some(t => t.message === text && t.title === options.title)) {
    return;
  }
  queue.push({
    id: nextId++,
    type: options.type ?? 'info',
    title: options.title,
    message: text,
  });
  notify?.();
}

/** Shows an API/network error as a red toast. */
export function showApiError(error: unknown, fallback: string, title?: string) {
  showToast(getApiErrorMessage(error, fallback), { type: 'error', title });
}

const ICONS = { error: CircleAlert, success: CircleCheck, info: Info };
const ACCENTS: Record<ToastType, string> = {
  error: brand.danger,
  success: brand.success,
  info: brand.primary,
};

/** Mount once at the app root, after the navigator. */
export function AppToastHost() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [current, setCurrent] = useState<ToastRequest | null>(null);
  const progress = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hide = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    Animated.timing(progress, {
      toValue: 0,
      duration: ANIM_MS,
      useNativeDriver: true,
    }).start(() => setCurrent(queue.shift() ?? null));
  }, [progress]);

  useEffect(() => {
    notify = () => setCurrent(prev => prev ?? queue.shift() ?? null);
    notify();
    return () => {
      notify = null;
    };
  }, []);

  useEffect(() => {
    if (!current) {
      return;
    }
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: ANIM_MS,
      useNativeDriver: true,
    }).start();
    timer.current = setTimeout(hide, VISIBLE_MS);
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, [current, hide, progress]);

  if (!current) {
    return null;
  }

  const Icon = ICONS[current.type];
  const accent = ACCENTS[current.type];
  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-24, 0],
  });

  return (
    <View
      pointerEvents="box-none"
      style={[styles.layer, { top: insets.top + spacing.xs }]}
    >
      <Animated.View style={{ opacity: progress, transform: [{ translateY }] }}>
        <Pressable
          key={current.id}
          onPress={hide}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          accessibilityHint="Tap to dismiss"
          style={[
            styles.toast,
            { backgroundColor: colors.surface, borderLeftColor: accent },
          ]}
        >
          <Icon size={20} color={accent} strokeWidth={2} />
          <View style={styles.texts}>
            {current.title ? (
              <AppText variant="label" color={colors.textPrimary}>
                {current.title}
              </AppText>
            ) : null}
            <AppText variant="caption" color={colors.textSecondary}>
              {current.message}
            </AppText>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    zIndex: 1000,
    elevation: 1000,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderLeftWidth: 4,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  texts: { flex: 1, gap: 2 },
});
