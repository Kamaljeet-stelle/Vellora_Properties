import {
  BellRing,
  ChevronDown,
  ChevronRight,
  Pause,
  Play,
  Trash2,
} from 'lucide-react-native';
import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AccountSavedSearch } from '../../../types';
import { styles } from './SavedSearchAlertRow.styles';

type SavedSearchAlertRowProps = {
  search: AccountSavedSearch;
  frequencyLabel: string;
  busy: boolean;
  onPickFrequency: (search: AccountSavedSearch) => void;
  onToggleActive: (search: AccountSavedSearch) => void;
  onDelete: (search: AccountSavedSearch) => void;
  onOpen: (search: AccountSavedSearch) => void;
};

export const SavedSearchAlertRow = memo(function SavedSearchAlertRowBase({
  search,
  frequencyLabel,
  busy,
  onPickFrequency,
  onToggleActive,
  onDelete,
  onOpen,
}: SavedSearchAlertRowProps) {
  const { colors } = useAppTheme();
  const actionStyle = [styles.action, { borderColor: colors.border }];
  const ToggleIcon = search.isActive ? Pause : Play;
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        busy && styles.busy,
      ]}
    >
      <View style={styles.top}>
        <View style={styles.text}>
          <AppText variant="cardTitle" numberOfLines={2}>
            {search.name}
          </AppText>
          {search.summary ? (
            <AppText variant="caption" muted numberOfLines={2}>
              {search.summary}
            </AppText>
          ) : null}
        </View>
        {search.newThisWeek ? (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <AppText variant="tiny" color={colors.onPrimary}>
              {search.newThisWeek} new
            </AppText>
          </View>
        ) : null}
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Alert frequency: ${frequencyLabel}`}
          disabled={busy}
          onPress={() => onPickFrequency(search)}
          style={actionStyle}
        >
          <BellRing size={15} color={colors.primary} />
          <AppText variant="label">{frequencyLabel}</AppText>
          <ChevronDown size={15} color={colors.textSecondary} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          onPress={() => onToggleActive(search)}
          style={actionStyle}
        >
          <ToggleIcon size={15} color={colors.textPrimary} />
          <AppText variant="label">
            {search.isActive ? 'Pause alerts' : 'Resume alerts'}
          </AppText>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${search.name}`}
          disabled={busy}
          onPress={() => onDelete(search)}
          style={actionStyle}
        >
          <Trash2 size={15} color={colors.danger} />
          <AppText variant="label" color={colors.danger}>
            Delete
          </AppText>
        </Pressable>
      </View>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <AppText variant="caption" muted>
          {search.created ? `Saved ${search.created}` : ''}
        </AppText>
        <Pressable
          accessibilityRole="link"
          hitSlop={8}
          onPress={() => onOpen(search)}
          style={styles.results}
        >
          <AppText variant="label" color={colors.primary}>
            {search.matches} results
          </AppText>
          <ChevronRight size={16} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
});
