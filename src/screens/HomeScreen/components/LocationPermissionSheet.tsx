import { MapPin } from 'lucide-react-native';
import { View } from 'react-native';
import { AppButton, AppText, BottomSheet } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './LocationPermissionSheet.styles';

type LocationPermissionSheetProps = {
  visible: boolean;
  onAllow: () => void;
  onDeny: () => void;
};

export function LocationPermissionSheet({
  visible,
  onAllow,
  onDeny,
}: LocationPermissionSheetProps) {
  const { colors } = useAppTheme();
  return (
    <BottomSheet
      visible={visible}
      onClose={onDeny}
      title="Find Properties Near You"
    >
      <View style={styles.illustration}>
        <View style={[styles.halo, { backgroundColor: colors.primarySoft }]}>
          <View style={[styles.inner, { backgroundColor: colors.surface }]}>
            <MapPin size={48} color={colors.primary} strokeWidth={1.4} />
          </View>
        </View>
      </View>
      <AppText variant="caption" center style={styles.message}>
        Allow location access to see properties for sale close to where you are.
        You can change this later in Settings.
      </AppText>
      <View style={styles.actions}>
        <AppButton
          title="Not now"
          variant="light"
          onPress={onDeny}
          style={styles.flex}
        />
        <AppButton title="Allow" onPress={onAllow} style={styles.flex} />
      </View>
    </BottomSheet>
  );
}
