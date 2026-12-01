import { View } from 'react-native';
import { AppText, Chip, FormSection } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './MediaSection.styles';
import type { SectionProps } from './types';

export function AmenitiesSection({
  values,
  errors,
  setField,
  options,
}: SectionProps) {
  const { colors } = useAppTheme();
  const toggle = (id: number) =>
    setField(
      'amenities',
      values.amenities.includes(id)
        ? values.amenities.filter(a => a !== id)
        : [...values.amenities, id],
    );
  return (
    <FormSection title="Amenities">
      <View style={styles.wrap}>
        {options.amenities.map(a => (
          <Chip
            key={a.value}
            label={a.label}
            selected={values.amenities.includes(a.value)}
            onPress={() => toggle(a.value)}
            style={styles.amenity}
          />
        ))}
      </View>
      {errors.amenities ? (
        <AppText variant="caption" color={colors.danger}>
          {errors.amenities}
        </AppText>
      ) : null}
    </FormSection>
  );
}
