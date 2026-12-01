import { useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import {
  AppButton,
  AppText,
  EmptyState,
  OptionSheet,
  ScreenLayout,
} from '../../components';
import { useAppTheme } from '../../theme';
import { SelectField } from './components';
import { alertsMessage, labelOf, pickerTitles, type PickerKey } from './data';
import { useAccountPreferences } from './hooks/useAccountPreferences';
import { styles } from './styles';

export function AccountPreferencesScreen() {
  const { colors } = useAppTheme();
  const prefs = useAccountPreferences();
  const [picker, setPicker] = useState<PickerKey | null>(null);
  const { options } = prefs;

  if (prefs.loading || prefs.error || !options) {
    return (
      <ScreenLayout title="Preferences">
        {prefs.error ? (
          <EmptyState
            title="Unable to load preferences"
            message={prefs.error}
            actionLabel="Try again"
            onAction={prefs.refresh}
          />
        ) : (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        )}
      </ScreenLayout>
    );
  }

  const sheet = {
    currency: {
      options: options.currencies,
      value: prefs.currency,
      onSelect: prefs.setCurrency,
    },
    areaUnit: {
      options: options.areaUnits,
      value: prefs.areaUnit,
      onSelect: prefs.setAreaUnit,
    },
    frequency: {
      options: options.frequencies,
      value: prefs.frequency,
      onSelect: prefs.setFrequency,
    },
  }[picker ?? 'currency'];

  const cardStyle = [
    styles.card,
    { backgroundColor: colors.surface, borderColor: colors.border },
  ];
  const hasSearches = prefs.searchCount > 0;

  return (
    <ScreenLayout title="Preferences">
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={prefs.refreshing}
            onRefresh={prefs.refresh}
            tintColor={colors.primary}
          />
        }
      >
        <View style={cardStyle}>
          <AppText variant="caption" muted>
            Currency and area unit used across prices and property sizes.
          </AppText>
          <SelectField
            label="Currency"
            value={labelOf(options.currencies, prefs.currency)}
            onPress={() => setPicker('currency')}
          />
          <SelectField
            label="Area unit"
            value={labelOf(options.areaUnits, prefs.areaUnit)}
            onPress={() => setPicker('areaUnit')}
          />
          <AppButton
            title="Save preferences"
            loading={prefs.saving === 'display'}
            disabled={prefs.saving !== null}
            onPress={prefs.savePreferences}
          />
        </View>

        <View style={cardStyle}>
          <View style={styles.cardHead}>
            <AppText variant="cardTitle">Search alerts</AppText>
            <AppText variant="caption" muted>
              {alertsMessage(prefs.searchCount)}
            </AppText>
          </View>
          <SelectField
            label="Frequency"
            value={labelOf(options.frequencies, prefs.frequency)}
            disabled={!hasSearches}
            onPress={() => setPicker('frequency')}
          />
          <AppButton
            title="Update all alerts"
            variant="outline"
            loading={prefs.saving === 'alerts'}
            disabled={prefs.saving !== null || !hasSearches}
            onPress={prefs.updateAllAlerts}
          />
        </View>
      </ScrollView>
      <OptionSheet
        visible={picker !== null}
        title={pickerTitles[picker ?? 'currency']}
        options={sheet.options}
        value={sheet.value}
        onSelect={sheet.onSelect}
        onClose={() => setPicker(null)}
      />
    </ScreenLayout>
  );
}
