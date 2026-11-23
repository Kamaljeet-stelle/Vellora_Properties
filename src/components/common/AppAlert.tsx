import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { radius, spacing, useAppTheme } from '../../theme';
import { AppText } from '../atoms';

export type AppAlertButton = {
  text?: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
};

type AlertRequest = {
  title: string;
  message?: string;
  buttons: AppAlertButton[];
};

const queue: AlertRequest[] = [];
let notify: (() => void) | null = null;

/** Imperative themed replacement for Alert.alert — usable from anywhere. */
export function appAlert(
  title: string,
  message?: string,
  buttons?: AppAlertButton[],
) {
  queue.push({
    title,
    message,
    buttons: buttons?.length ? buttons : [{ text: 'OK' }],
  });
  notify?.();
}

export function AppAlertHost() {
  const { colors } = useAppTheme();
  const [current, setCurrent] = useState<AlertRequest | null>(null);

  useEffect(() => {
    notify = () => setCurrent(prev => prev ?? queue.shift() ?? null);
    notify();
    return () => {
      notify = null;
    };
  }, []);

  const choose = (button?: AppAlertButton) => {
    setCurrent(queue.shift() ?? null);
    button?.onPress?.();
  };

  const cancel = current?.buttons.find(b => b.style === 'cancel');

  return (
    <Modal
      visible={!!current}
      transparent
      animationType="fade"
      onRequestClose={() => choose(cancel)}
    >
      <View style={styles.backdrop}>
        {current ? (
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <AppText variant="sectionTitle" style={styles.center}>
              {current.title}
            </AppText>
            {current.message ? (
              <AppText muted style={styles.center}>
                {current.message}
              </AppText>
            ) : null}
            <View style={styles.actions}>
              {current.buttons.map((button, index) => {
                const bg =
                  button.style === 'destructive'
                    ? colors.danger
                    : button.style === 'cancel'
                    ? colors.border
                    : colors.primary;
                return (
                  <Pressable
                    key={`${button.text}-${index}`}
                    style={[styles.button, { backgroundColor: bg }]}
                    onPress={() => choose(button)}
                  >
                    <AppText
                      variant="cardTitle"
                      color={
                        button.style === 'cancel'
                          ? colors.textPrimary
                          : '#FFFFFF'
                      }
                    >
                      {button.text ?? 'OK'}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.xs,
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  center: { textAlign: 'center' },
  actions: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.md },
  button: {
    flex: 1,
    height: 46,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
