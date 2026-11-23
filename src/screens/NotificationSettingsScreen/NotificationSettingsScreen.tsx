import { ScrollView, View } from 'react-native';
import { AppText, ScreenLayout, Toggle } from '../../components';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setNotificationPref } from '../../store/slices/appSlice';
import { useAppTheme } from '../../theme';
import { NOTIFICATION_OPTIONS } from './data';
import { styles } from './styles';

export function NotificationSettingsScreen() {
  const { colors } = useAppTheme();
  const dispatch = useAppDispatch();
  const prefs = useAppSelector(state => state.app.notificationPrefs);

  return (
    <ScreenLayout title="Notification Settings">
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="cardTitle" style={styles.heading}>
          Push & Email
        </AppText>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          {NOTIFICATION_OPTIONS.map((option, index) => (
            <View
              key={option.key}
              style={[
                styles.row,
                index > 0 && [
                  styles.divider,
                  { borderTopColor: colors.border },
                ],
              ]}
            >
              <View style={styles.text}>
                <AppText variant="label">{option.title}</AppText>
                <AppText variant="caption" muted>
                  {option.caption}
                </AppText>
              </View>
              <Toggle
                label={option.title}
                value={prefs[option.key]}
                onValueChange={value =>
                  dispatch(setNotificationPref({ key: option.key, value }))
                }
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenLayout>
  );
}
