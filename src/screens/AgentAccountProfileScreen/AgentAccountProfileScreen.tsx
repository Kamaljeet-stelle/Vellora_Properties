import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import {
  AppButton,
  AppText,
  ChecklistList,
  DashboardCard,
  EmptyState,
  PickerField,
  ScreenLayout,
  StatusPill,
  TextField,
} from '../../components';
import { useAppTheme } from '../../theme';
import { AvatarPicker, LanguageChips } from './components';
import { verificationPill } from './data';
import { useAgentProfile } from './hooks/useAgentProfile';
import { styles } from './styles';

/** Agent profile + verification (welvorra.com /agent/profile). */
export function AgentAccountProfileScreen() {
  const { colors } = useAppTheme();
  const {
    data,
    loading,
    refreshing,
    error,
    refresh,
    form,
    errors,
    avatar,
    busy,
    setField,
    toggleLanguage,
    pickAvatar,
    save,
    requestVerification,
  } = useAgentProfile();

  if (!data || !form) {
    return (
      <ScreenLayout title="Agent Profile">
        {loading ? (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        ) : (
          <EmptyState
            title="Couldn't load your profile"
            message={error ?? 'Please try again.'}
            actionLabel="Try again"
            onAction={refresh}
          />
        )}
      </ScreenLayout>
    );
  }

  const { profile, agencies, checklist } = data;

  return (
    <ScreenLayout title="Agent Profile">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
      >
        <View style={styles.header}>
          <AppText variant="caption" muted numberOfLines={1} style={styles.flex}>
            {profile.email}
          </AppText>
          <StatusPill status={verificationPill(profile.verification)} />
        </View>

        <View
          style={[
            styles.form,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <AvatarPicker
            name={form.name}
            uri={avatar?.uri ?? profile.avatarUrl}
            errorText={errors.avatar}
            onPick={pickAvatar}
          />
          <TextField
            label="Name *"
            autoCapitalize="words"
            textContentType="name"
            value={form.name}
            errorText={errors.name}
            onChangeText={v => setField('name', v)}
          />
          <TextField
            label="Phone"
            keyboardType="phone-pad"
            textContentType="telephoneNumber"
            value={form.phone}
            errorText={errors.phone}
            onChangeText={v => setField('phone', v)}
          />
          <PickerField
            label="Agency"
            options={agencies}
            value={form.agencyId ?? ''}
            emptyLabel="Independent"
            searchPlaceholder="Search agencies"
            errorText={errors.agency_id}
            onChange={v => setField('agencyId', v || undefined)}
          />
          <TextField
            label="Designation"
            value={form.designation}
            errorText={errors.designation}
            onChangeText={v => setField('designation', v)}
          />
          <View>
            <TextField
              label="RERA BRN"
              autoCapitalize="none"
              autoCorrect={false}
              value={form.brn}
              errorText={errors.brn}
              onChangeText={v => setField('brn', v)}
            />
            {errors.brn ? null : (
              <AppText variant="caption" muted style={styles.hint}>
                Changing the BRN clears verification until it is checked again.
              </AppText>
            )}
          </View>
          <TextField
            label="WhatsApp"
            keyboardType="phone-pad"
            value={form.whatsapp}
            errorText={errors.whatsapp}
            onChangeText={v => setField('whatsapp', v)}
          />
          <LanguageChips
            selected={form.languages}
            onToggle={toggleLanguage}
            errorText={errors.languages}
          />
          <TextField
            label="Bio"
            multiline
            value={form.bio}
            errorText={errors.bio}
            onChangeText={v => setField('bio', v)}
          />
          {errors.form ? (
            <AppText variant="caption" color={colors.danger}>
              {errors.form}
            </AppText>
          ) : null}
          <View style={styles.actions}>
            <AppButton
              title={busy === 'save' ? 'Saving…' : 'Save profile'}
              loading={busy === 'save'}
              disabled={busy !== null}
              onPress={save}
            />
            {profile.verification === 'unverified' ? (
              <AppButton
                title={busy === 'verify' ? 'Requesting…' : 'Request verification'}
                variant="outline"
                loading={busy === 'verify'}
                disabled={busy !== null}
                onPress={requestVerification}
              />
            ) : null}
            {profile.verification === 'pending' && profile.requestedAt ? (
              <AppText variant="caption" muted center>
                Requested {profile.requestedAt}
              </AppText>
            ) : null}
          </View>
        </View>

        {checklist.length ? (
          <DashboardCard title="Profile checklist">
            <ChecklistList items={checklist} />
          </DashboardCard>
        ) : null}
      </ScrollView>
    </ScreenLayout>
  );
}
