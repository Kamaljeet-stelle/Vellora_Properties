import { useMemo } from 'react';
import { View } from 'react-native';
import { FormSection, TextField } from '../../../components';
import { toSheetOptions } from '../data';
import { formSectionStyles as styles } from '../../../components';
import { PickerField } from '../../../components';
import { TextHint } from './TextHint';
import type { SectionProps } from './types';

const toId = (v: string) => (v ? Number(v) : undefined);

export function BasicsSection({
  values,
  errors,
  setField,
  options,
}: SectionProps) {
  const types = useMemo(() => toSheetOptions(options.types), [options.types]);
  const locations = useMemo(
    () => toSheetOptions(options.locations),
    [options.locations],
  );
  const completion = useMemo(
    () => toSheetOptions(options.completion),
    [options.completion],
  );

  return (
    <FormSection title="Basics">
      <TextField
        label="Title"
        value={values.title}
        onChangeText={t => setField('title', t)}
        errorText={errors.title}
      />
      <View>
        <TextField
          label="Description"
          value={values.description}
          onChangeText={t => setField('description', t)}
          errorText={errors.description}
          multiline
        />
        {errors.description ? null : (
          <TextHint text="At least 30 characters." />
        )}
      </View>
      <PickerField
        label="Property type"
        options={types}
        value={values.propertyTypeId != null ? String(values.propertyTypeId) : ''}
        onChange={v => setField('propertyTypeId', toId(v))}
        placeholder="Select type"
        errorText={errors.property_type_id}
      />
      <PickerField
        label="Location"
        options={locations}
        value={values.locationId != null ? String(values.locationId) : ''}
        onChange={v => setField('locationId', toId(v))}
        placeholder="Select location"
        searchPlaceholder="Search area, community or building"
        errorText={errors.location_id}
      />
      <View style={styles.row}>
        <TextField
          label="Price (AED)"
          value={values.price}
          onChangeText={t => setField('price', t.replace(/[^0-9.]/g, ''))}
          keyboardType="decimal-pad"
          errorText={errors.price}
          containerStyle={styles.flex}
        />
        <PickerField
          label="Completion"
          options={completion}
          value={values.completionStatus}
          onChange={v => setField('completionStatus', v)}
          errorText={errors.completion_status}
          style={styles.flex}
        />
      </View>
      <TextField
        label="Address"
        value={values.address}
        onChangeText={t => setField('address', t)}
        errorText={errors.address}
      />
      <View>
        <TextField
          label="Permit number"
          value={values.permitNumber}
          onChangeText={t => setField('permitNumber', t)}
          errorText={errors.permit_number}
          autoCapitalize="characters"
        />
        {errors.permit_number ? null : (
          <TextHint text="Required before submitting for review." />
        )}
      </View>
    </FormSection>
  );
}
