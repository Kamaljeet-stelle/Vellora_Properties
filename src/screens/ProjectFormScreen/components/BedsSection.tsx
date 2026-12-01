import { View } from 'react-native';
import {
  AppText,
  Chip,
  FormSection,
  TextField,
  formSectionStyles as section,
} from '../../../components';
import { useAppTheme } from '../../../theme';
import { digits } from '../data';
import { styles } from './BedsSection.styles';
import type { ProjectSectionProps } from './types';

/** "Beds & unit types": bedroom range + unit type chips (multi-select). */
export function BedsSection({
  values,
  errors,
  setField,
  options,
}: ProjectSectionProps) {
  const { colors } = useAppTheme();
  const toggle = (type: string) =>
    setField(
      'unitTypes',
      values.unitTypes.includes(type)
        ? values.unitTypes.filter(t => t !== type)
        : [...values.unitTypes, type],
    );

  return (
    <FormSection title="Beds & unit types">
      <View style={section.row}>
        <TextField
          label="Beds from"
          value={values.bedroomsMin}
          onChangeText={t => setField('bedroomsMin', digits(t).slice(0, 2))}
          keyboardType="number-pad"
          errorText={errors.bedrooms_min}
          containerStyle={section.flex}
        />
        <TextField
          label="Beds to"
          value={values.bedroomsMax}
          onChangeText={t => setField('bedroomsMax', digits(t).slice(0, 2))}
          keyboardType="number-pad"
          errorText={errors.bedrooms_max}
          containerStyle={section.flex}
        />
      </View>
      <View>
        <AppText variant="label" style={styles.label}>
          Unit types
        </AppText>
        <View style={styles.wrap}>
          {options.unitTypes.map(t => (
            <Chip
              key={t.value}
              label={t.label}
              selected={values.unitTypes.includes(t.value)}
              onPress={() => toggle(t.value)}
              style={styles.chip}
            />
          ))}
        </View>
        {errors.unit_types ? (
          <AppText variant="caption" color={colors.danger} style={styles.error}>
            {errors.unit_types}
          </AppText>
        ) : null}
      </View>
    </FormSection>
  );
}
