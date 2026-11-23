import { View } from 'react-native';
import { AppText, Chip } from '../../../components';
import { AMENITIES } from '../../../constants/appConstants';
import { toggleItem } from '../data';
import { stepStyles } from './Step.styles';
import type { StepProps } from './stepTypes';

export function StepAmenities({ draft, onChange }: StepProps) {
  return (
    <View style={stepStyles.container}>
      <View style={stepStyles.group}>
        <AppText variant="headerTitle">Amenities</AppText>
        <AppText variant="label">
          Select everything your property offers.
        </AppText>
      </View>
      <View style={stepStyles.chips}>
        {AMENITIES.map(amenity => (
          <Chip
            key={amenity}
            label={amenity}
            selected={draft.amenities.includes(amenity)}
            onPress={() =>
              onChange({ amenities: toggleItem(draft.amenities, amenity) })
            }
          />
        ))}
      </View>
    </View>
  );
}
