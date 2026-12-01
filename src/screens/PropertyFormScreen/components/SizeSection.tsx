import { useMemo } from 'react';
import { View } from 'react-native';
import { FormSection, TextField } from '../../../components';
import { toSheetOptions } from '../data';
import { formSectionStyles as styles } from '../../../components';
import { PickerField } from '../../../components';
import type { SectionProps } from './types';

const digits = (t: string) => t.replace(/[^0-9]/g, '');

export function SizeSection({ values, errors, setField, options }: SectionProps) {
  const furnishing = useMemo(
    () => toSheetOptions(options.furnishing),
    [options.furnishing],
  );
  return (
    <FormSection title="Size & layout">
      <View style={styles.row}>
        <TextField
          label="Bedrooms"
          value={values.bedrooms}
          onChangeText={t => setField('bedrooms', digits(t))}
          keyboardType="number-pad"
          errorText={errors.bedrooms}
          containerStyle={styles.flex}
        />
        <TextField
          label="Bathrooms"
          value={values.bathrooms}
          onChangeText={t => setField('bathrooms', digits(t))}
          keyboardType="number-pad"
          errorText={errors.bathrooms}
          containerStyle={styles.flex}
        />
      </View>
      <View style={styles.row}>
        <TextField
          label="Area (sq ft)"
          value={values.areaSqft}
          onChangeText={t => setField('areaSqft', t.replace(/[^0-9.]/g, ''))}
          keyboardType="decimal-pad"
          errorText={errors.area_sqft}
          containerStyle={styles.flex}
        />
        <PickerField
          label="Furnishing"
          options={furnishing}
          emptyLabel="Not specified"
          value={values.furnishing}
          onChange={v => setField('furnishing', v)}
          errorText={errors.furnishing}
          style={styles.flex}
        />
      </View>
    </FormSection>
  );
}
