import { MapPin } from 'lucide-react-native';
import { View } from 'react-native';
import { AppText, TextField } from '../../../components';
import { SelectField } from './SelectField';
import { stepStyles } from './Step.styles';
import type { StepProps } from './stepTypes';

type StepLocationProps = StepProps & { onPickCommunity: () => void };

export function StepLocation({
  draft,
  onChange,
  errors = {},
  onPickCommunity,
}: StepLocationProps) {
  return (
    <View style={stepStyles.container}>
      <AppText variant="headerTitle" style={stepStyles.heading}>
        Where Is It?
      </AppText>
      <SelectField
        label="Community"
        icon={MapPin}
        value={draft.community}
        placeholder="Select a community"
        errorText={errors.community}
        onPress={onPickCommunity}
      />
      <TextField
        label="Building or project"
        placeholder="e.g. Marina Gate"
        value={draft.building ?? ''}
        errorText={errors.building}
        maxLength={120}
        onChangeText={building => onChange({ building })}
        returnKeyType="done"
      />
    </View>
  );
}
