import { Pressable, View } from 'react-native';
import { AppText, SegmentedControl, TextField } from '../../../components';
import { useAppTheme } from '../../../theme';
import {
  COMPLETION_OPTIONS,
  FURNISHING_OPTIONS,
  bedroomsLabel,
  formatDigits,
  needsRooms,
  titleSuggestion,
  type PickerKind,
} from '../data';
import { SelectField } from './SelectField';
import { stepStyles } from './Step.styles';
import type { StepProps } from './stepTypes';

type StepDetailsProps = StepProps & { onPick: (kind: PickerKind) => void };

export function StepDetails({ draft, onChange, onPick }: StepDetailsProps) {
  const { colors } = useAppTheme();
  const suggestion = titleSuggestion(draft);

  return (
    <View style={stepStyles.container}>
      <AppText variant="headerTitle" style={stepStyles.heading}>
        Property Details
      </AppText>
      <View style={stepStyles.group}>
        <TextField
          label="Listing title"
          placeholder="e.g. Upgraded 2 bed with marina view"
          value={draft.title ?? ''}
          onChangeText={title => onChange({ title })}
        />
        {suggestion ? (
          <Pressable
            accessibilityRole="button"
            accessibilityHint="Uses the suggested title"
            onPress={() => onChange({ title: suggestion })}
          >
            <AppText variant="caption" color={colors.primary}>
              Use "{suggestion}"
            </AppText>
          </Pressable>
        ) : null}
      </View>
      <TextField
        label="Sale price (AED)"
        placeholder="e.g. 1,850,000"
        keyboardType="number-pad"
        value={draft.price ?? ''}
        onChangeText={text => onChange({ price: formatDigits(text) })}
      />
      <TextField
        label="Built-up Area (SQ FT)"
        placeholder="e.g. 1,250"
        keyboardType="number-pad"
        value={draft.area ?? ''}
        onChangeText={text => onChange({ area: formatDigits(text) })}
      />
      {needsRooms(draft) ? (
        <View style={stepStyles.row}>
          <SelectField
            label="Bedrooms"
            value={bedroomsLabel(draft.bedrooms)}
            onPress={() => onPick('bedrooms')}
            style={stepStyles.flex}
          />
          <SelectField
            label="Bathrooms"
            value={
              draft.bathrooms == null ? undefined : String(draft.bathrooms)
            }
            onPress={() => onPick('bathrooms')}
            style={stepStyles.flex}
          />
        </View>
      ) : null}
      <View style={stepStyles.group}>
        <AppText variant="label">Completion</AppText>
        <SegmentedControl
          options={COMPLETION_OPTIONS}
          value={draft.completion}
          onChange={completion => onChange({ completion })}
        />
      </View>
      <View style={stepStyles.group}>
        <AppText variant="label">Furnishing</AppText>
        <SegmentedControl
          options={FURNISHING_OPTIONS}
          value={draft.furnishing}
          onChange={furnishing => onChange({ furnishing })}
        />
      </View>
      <TextField
        label="Description"
        placeholder="Layout, views, upgrades, nearby amenities"
        multiline
        value={draft.description ?? ''}
        onChangeText={description => onChange({ description })}
      />
    </View>
  );
}
