import { ScrollView, View } from 'react-native';
import { AppButton, Avatar, ScreenLayout, TextField } from '../../components';
import { PHONE_PREFIX } from '../../constants/appConstants';
import type { RootStackScreenProps } from '../../navigation/types';
import { useEditProfile } from './hooks/useEditProfile';
import { styles } from './styles';

type Props = RootStackScreenProps<'EditProfile'>;

export function EditProfileScreen({ navigation }: Props) {
  const { form, errors, saving, setField, save } = useEditProfile(
    navigation.goBack,
  );

  return (
    <ScreenLayout
      title="Edit Profile"
      footer={
        <AppButton title="Save changes" loading={saving} onPress={save} />
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.avatar}>
          <Avatar name={form.name || 'Welvorra User'} size={88} />
        </View>
        <TextField
          placeholder="Name"
          accessibilityLabel="Name"
          autoCapitalize="words"
          textContentType="name"
          value={form.name}
          errorText={errors.name}
          onChangeText={value => setField('name', value)}
        />
        <TextField
          placeholder="Email"
          accessibilityLabel="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="emailAddress"
          value={form.email}
          errorText={errors.email}
          onChangeText={value => setField('email', value)}
        />
        <TextField
          prefix={PHONE_PREFIX}
          accessibilityLabel="Mobile number"
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          value={form.phone}
          errorText={errors.phone}
          onChangeText={value => setField('phone', value.replace(/\D/g, ''))}
        />
      </ScrollView>
    </ScreenLayout>
  );
}
