import { useMemo } from 'react';
import { View } from 'react-native';
import { AppButton, AppText, TextField } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AgentChoice, Option } from '../../../types';
import { PickerField } from '../../../components';
import type { AgentRequestForm } from '../hooks/useAgentRequests';
import { styles } from './AgentRequestFormCard.styles';

type Props = {
  form: AgentRequestForm;
  errors: Record<string, string>;
  properties: Option[];
  agents: AgentChoice[];
  sending: boolean;
  setField: (key: keyof AgentRequestForm, value: string) => void;
  onSubmit: () => void;
};

/** Property / agent / phone / message form of the website page. */
export function AgentRequestFormCard({
  form,
  errors,
  properties,
  agents,
  sending,
  setField,
  onSubmit,
}: Props) {
  const { colors } = useAppTheme();
  const agentOptions = useMemo(
    () =>
      agents.map(a => ({
        value: a.id,
        label: a.agency ? `${a.name} · ${a.agency}` : a.name,
      })),
    [agents],
  );
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <PickerField
        label="Property"
        options={properties}
        emptyLabel="Not listed yet"
        value={form.propertyId}
        onChange={v => setField('propertyId', v)}
        searchPlaceholder="Search your properties"
        errorText={errors.property_id}
      />
      <PickerField
        label="Agent"
        options={agentOptions}
        emptyLabel="Match me with an agent"
        value={form.agentId}
        onChange={v => setField('agentId', v)}
        searchPlaceholder="Search agent or agency"
        errorText={errors.agent_id}
      />
      <TextField
        label="Phone"
        value={form.phone}
        onChangeText={t => setField('phone', t)}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        errorText={errors.phone}
      />
      <TextField
        label="Message"
        placeholder="When is the property available, and anything the agent should know."
        value={form.message}
        onChangeText={t => setField('message', t)}
        multiline
        errorText={errors.message}
      />
      {errors.form ? (
        <AppText variant="caption" color={colors.danger}>
          {errors.form}
        </AppText>
      ) : null}
      <AppButton
        title={sending ? 'Sending…' : 'Request a call'}
        disabled={sending}
        onPress={onSubmit}
      />
    </View>
  );
}
