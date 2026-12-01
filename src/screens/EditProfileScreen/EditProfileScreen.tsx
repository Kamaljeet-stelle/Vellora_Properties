import { useCallback, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import { AppButton, Avatar, ScreenLayout, TextField } from '../../components';
import { PHONE_PREFIX } from '../../constants/appConstants';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppSelector } from '../../store/hooks';
import { DeleteAccountCard, VerifyEmailNotice } from './components';
import { useDeleteAccount } from './hooks/useDeleteAccount';
import { useEditProfile } from './hooks/useEditProfile';
import { styles } from './styles';

type Props = RootStackScreenProps<'EditProfile'>;

export function EditProfileScreen({ navigation, route }: Props) {
  const {
    form,
    errors,
    saving,
    setField,
    save,
    emailUnverified,
    resending,
    resendVerification,
  } = useEditProfile(navigation.goBack);
  const signedIn = useAppSelector(state => !!state.auth.token);
  const onDeleted = useCallback(
    () => navigation.navigate('MainTabs', { screen: 'Home' }),
    [navigation],
  );
  const deletion = useDeleteAccount(onDeleted);
  const scrollRef = useRef<ScrollView>(null);
  // Profile menu "Delete account" opens this screen scrolled to that form.
  const scrollToDelete = useCallback(() => {
    if (route.params?.focus === 'delete') {
      scrollRef.current?.scrollToEnd({ animated: true });
    }
  }, [route.params?.focus]);

  return (
    <ScreenLayout
      title="Edit Profile"
      footer={
        <AppButton title="Save changes" loading={saving} onPress={save} />
      }
    >
      <ScrollView
        ref={scrollRef}
        onContentSizeChange={scrollToDelete}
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
        {emailUnverified ? (
          <VerifyEmailNotice sending={resending} onResend={resendVerification} />
        ) : null}
        {signedIn ? (
          <DeleteAccountCard
            password={deletion.password}
            onChangePassword={deletion.setPassword}
            error={deletion.error}
            deleting={deletion.deleting}
            onDelete={deletion.confirmDelete}
          />
        ) : null}
      </ScrollView>
    </ScreenLayout>
  );
}
