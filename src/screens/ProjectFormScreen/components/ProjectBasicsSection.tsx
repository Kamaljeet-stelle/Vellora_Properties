import { useMemo } from 'react';
import { View } from 'react-native';
import {
  FormSection,
  PickerField,
  TextField,
  formSectionStyles as styles,
} from '../../../components';
import { digits, toSheetOptions } from '../data';
import type { ProjectSectionProps } from './types';

const toId = (v: string) => (v ? Number(v) : undefined);

/** "Basics": name, developer, location, status, price, handover, plan, %. */
export function ProjectBasicsSection({
  values,
  errors,
  setField,
  options,
}: ProjectSectionProps) {
  const developers = useMemo(
    () => toSheetOptions(options.developers),
    [options.developers],
  );
  const locations = useMemo(
    () => toSheetOptions(options.locations),
    [options.locations],
  );
  const statuses = useMemo(
    () => toSheetOptions(options.statuses),
    [options.statuses],
  );

  return (
    <FormSection title="Basics">
      <TextField
        label="Project name"
        value={values.name}
        onChangeText={t => setField('name', t)}
        errorText={errors.name}
      />
      <PickerField
        label="Developer"
        options={developers}
        emptyLabel="No developer"
        value={values.developerId != null ? String(values.developerId) : ''}
        onChange={v => setField('developerId', toId(v))}
        searchPlaceholder="Search developer"
        errorText={errors.developer_id}
      />
      <PickerField
        label="Location"
        options={locations}
        value={values.locationId != null ? String(values.locationId) : ''}
        onChange={v => setField('locationId', toId(v))}
        placeholder="Choose a community"
        searchPlaceholder="Search area, community or building"
        errorText={errors.location_id}
      />
      <View style={styles.row}>
        <PickerField
          label="Status"
          options={statuses}
          value={values.status}
          onChange={v => setField('status', v)}
          errorText={errors.status}
          style={styles.flex}
        />
        <TextField
          label="Starting price (AED)"
          value={values.launchPrice}
          onChangeText={t => setField('launchPrice', t.replace(/[^0-9.]/g, ''))}
          keyboardType="decimal-pad"
          errorText={errors.launch_price}
          containerStyle={styles.flex}
        />
      </View>
      <View style={styles.row}>
        <TextField
          label="Handover"
          placeholder="Q4 2028"
          value={values.handover}
          onChangeText={t => setField('handover', t)}
          errorText={errors.handover}
          containerStyle={styles.flex}
        />
        <TextField
          label="Payment plan"
          placeholder="60/40"
          value={values.paymentPlan}
          onChangeText={t => setField('paymentPlan', t)}
          errorText={errors.payment_plan}
          containerStyle={styles.flex}
        />
      </View>
      <TextField
        label="Completion %"
        value={values.completionPercent}
        onChangeText={t => setField('completionPercent', digits(t).slice(0, 3))}
        keyboardType="number-pad"
        errorText={errors.completion_percent}
      />
    </FormSection>
  );
}
