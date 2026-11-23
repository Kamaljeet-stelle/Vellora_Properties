import { View } from 'react-native';
import { AppText, Chip, SegmentedControl } from '../../../components';
import { PROPERTY_TYPE_LABELS } from '../../../constants/appConstants';
import type { PropertyCategory } from '../../../types';
import { CATEGORY_OPTIONS, typesForCategory } from '../data';
import { stepStyles } from './Step.styles';
import type { StepProps } from './stepTypes';

export function StepType({ draft, onChange }: StepProps) {
  const types = typesForCategory(draft.category);

  const changeCategory = (category: PropertyCategory) => {
    const keepType =
      draft.propertyType &&
      typesForCategory(category).includes(draft.propertyType);
    onChange({
      category,
      propertyType: keepType ? draft.propertyType : undefined,
    });
  };

  return (
    <View style={stepStyles.container}>
      <AppText variant="headerTitle" style={stepStyles.heading}>
        What Are You Selling?
      </AppText>
      <View style={stepStyles.group}>
        <AppText variant="label">Category</AppText>
        <SegmentedControl
          options={CATEGORY_OPTIONS}
          value={draft.category}
          onChange={changeCategory}
        />
      </View>
      <View style={stepStyles.group}>
        <AppText variant="label">Property type</AppText>
        <View style={stepStyles.chips}>
          {types.map(type => (
            <Chip
              key={type}
              label={PROPERTY_TYPE_LABELS[type]}
              selected={draft.propertyType === type}
              onPress={() => onChange({ propertyType: type })}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
