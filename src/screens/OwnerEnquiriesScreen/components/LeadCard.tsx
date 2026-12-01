import { Mail, Phone } from 'lucide-react-native';
import { memo, useMemo, useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import {
  AppButton,
  AppText,
  StatusPill,
  TextField,
} from '../../../components';
import { useAppTheme } from '../../../theme';
import type { Option, OwnerLead } from '../../../types';
import { PickerField } from '../../../components';
import { styles } from './LeadCard.styles';

type LeadCardProps = {
  lead: OwnerLead;
  statuses: Option[];
  busy: boolean;
  onSave: (id: string, patch: { status: string; notes: string }) => void;
  onOpenSubject: (slug: string) => void;
};

/** One enquiry with contact links and an editable status + notes (website `uh`). */
export const LeadCard = memo(function LeadCardBase({
  lead,
  statuses,
  busy,
  onSave,
  onOpenSubject,
}: LeadCardProps) {
  const { colors } = useAppTheme();
  const [status, setStatus] = useState(lead.status.value);
  const [notes, setNotes] = useState(lead.notes ?? '');
  const meta = useMemo(
    () =>
      [lead.sourceLabel, lead.received].filter(Boolean).join(' · '),
    [lead.received, lead.sourceLabel],
  );
  const slug = lead.subjectSlug;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.top}>
        <View style={styles.flex}>
          <AppText variant="cardTitle">{lead.name}</AppText>
          <AppText variant="caption" muted style={styles.meta}>
            {meta}
            {lead.subject ? (meta ? ' · ' : '') : ''}
            {lead.subject ? (
              slug ? (
                <AppText
                  variant="caption"
                  color={colors.primary}
                  onPress={() => onOpenSubject(slug)}
                  suppressHighlighting
                >
                  {lead.subject}
                </AppText>
              ) : (
                lead.subject
              )
            ) : null}
            {lead.reference ? ` · ${lead.reference}` : ''}
          </AppText>
        </View>
        <StatusPill status={lead.status} />
      </View>

      {lead.message ? <AppText>{lead.message}</AppText> : null}

      {lead.email || lead.phone ? (
        <View style={styles.links}>
          {lead.email ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => Linking.openURL(`mailto:${lead.email}`)}
              style={styles.link}
            >
              <Mail size={14} color={colors.primary} />
              <AppText variant="label" color={colors.primary}>
                {lead.email}
              </AppText>
            </Pressable>
          ) : null}
          {lead.phone ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => Linking.openURL(`tel:${lead.phone}`)}
              style={styles.link}
            >
              <Phone size={14} color={colors.primary} />
              <AppText variant="label" color={colors.primary}>
                {lead.phone}
              </AppText>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <View style={styles.editRow}>
        <PickerField
          label="Status"
          options={statuses}
          value={status}
          onChange={setStatus}
          style={styles.status}
        />
        <TextField
          label="Notes"
          placeholder="Follow-up notes"
          value={notes}
          onChangeText={setNotes}
          containerStyle={styles.flex}
        />
      </View>
      <AppButton
        title={busy ? 'Saving…' : 'Save'}
        size="sm"
        disabled={busy}
        onPress={() => onSave(lead.id, { status, notes })}
      />
    </View>
  );
});
