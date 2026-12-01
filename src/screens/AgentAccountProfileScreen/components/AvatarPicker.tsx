import { Camera } from 'lucide-react-native';
import { Image, View } from 'react-native';
import { AppButton, AppText, Avatar } from '../../../components';
import { useAppTheme } from '../../../theme';
import { SIZE, styles } from './AvatarPicker.styles';

type AvatarPickerProps = {
  name: string;
  /** Newly picked photo, else the saved one. */
  uri?: string;
  errorText?: string;
  onPick: () => void;
};

/** Website "Photo" field: current avatar (or initial) and a picker button. */
export function AvatarPicker({ name, uri, errorText, onPick }: AvatarPickerProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.row}>
      {uri ? (
        <Image source={{ uri }} style={styles.image} />
      ) : (
        <Avatar name={name || 'Agent'} size={SIZE} />
      )}
      <View style={styles.body}>
        <AppText variant="label">Photo</AppText>
        <AppButton
          title={uri ? 'Change photo' : 'Upload photo'}
          icon={Camera}
          variant="outline"
          size="sm"
          fullWidth={false}
          onPress={onPick}
        />
        {errorText ? (
          <AppText variant="caption" color={colors.danger}>
            {errorText}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}
