import { ChevronDown, ChevronUp } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, Checkbox, TextField } from '../../../components';
import { useAppTheme } from '../../../theme';
import { toSheetOptions } from '../data';
import { formSectionStyles as section } from '../../../components';
import { styles } from './MoreDetailsSection.styles';
import { PickerField } from '../../../components';
import type { SectionProps } from './types';

const MORE_FIELDS = [
  'sale_type',
  'project_id',
  'handover',
  'payment_plan',
  'service_charge',
  'video_url',
  'latitude',
  'longitude',
  'is_distressed',
];

/** Collapsible "More details · Optional" block of the website form. */
export function MoreDetailsSection({
  values,
  errors,
  setField,
  options,
}: SectionProps) {
  const { colors } = useAppTheme();
  const [open, setOpen] = useState(false);
  const hasError = MORE_FIELDS.some(f => errors[f]);
  const expanded = open || hasError;
  const saleTypes = useMemo(
    () => toSheetOptions(options.saleTypes),
    [options.saleTypes],
  );
  const projects = useMemo(
    () => toSheetOptions(options.projects),
    [options.projects],
  );
  const Icon = expanded ? ChevronUp : ChevronDown;

  return (
    <View
      style={[
        styles.box,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setOpen(o => !o)}
        style={styles.header}
      >
        <AppText variant="tiny" muted style={styles.title}>
          MORE DETAILS
        </AppText>
        <View style={styles.headerRight}>
          <AppText variant="caption" color={colors.primary}>
            Optional
          </AppText>
          <Icon size={18} color={colors.primary} />
        </View>
      </Pressable>
      {expanded ? (
        <View style={[styles.body, { borderTopColor: colors.border }]}>
          <PickerField
            label="Sale type"
            options={saleTypes}
            emptyLabel="Not specified"
            value={values.saleType}
            onChange={v => setField('saleType', v)}
            errorText={errors.sale_type}
          />
          <PickerField
            label="Project"
            options={projects}
            emptyLabel="None"
            value={values.projectId != null ? String(values.projectId) : ''}
            onChange={v => setField('projectId', v ? Number(v) : undefined)}
            searchPlaceholder="Search project"
            errorText={errors.project_id}
          />
          <View style={section.row}>
            <TextField
              label="Handover"
              placeholder="Q4 2027"
              value={values.handover}
              onChangeText={t => setField('handover', t)}
              errorText={errors.handover}
              containerStyle={section.flex}
            />
            <TextField
              label="Payment plan"
              placeholder="60/40"
              value={values.paymentPlan}
              onChangeText={t => setField('paymentPlan', t)}
              errorText={errors.payment_plan}
              containerStyle={section.flex}
            />
          </View>
          <TextField
            label="Service charge"
            value={values.serviceCharge}
            onChangeText={t =>
              setField('serviceCharge', t.replace(/[^0-9.]/g, ''))
            }
            keyboardType="decimal-pad"
            errorText={errors.service_charge}
          />
          <TextField
            label="Video URL"
            value={values.videoUrl}
            onChangeText={t => setField('videoUrl', t)}
            keyboardType="url"
            autoCapitalize="none"
            autoCorrect={false}
            errorText={errors.video_url}
          />
          <View style={section.row}>
            <TextField
              label="Latitude"
              value={values.latitude}
              onChangeText={t => setField('latitude', t)}
              keyboardType="numbers-and-punctuation"
              errorText={errors.latitude}
              containerStyle={section.flex}
            />
            <TextField
              label="Longitude"
              value={values.longitude}
              onChangeText={t => setField('longitude', t)}
              keyboardType="numbers-and-punctuation"
              errorText={errors.longitude}
              containerStyle={section.flex}
            />
          </View>
          <Checkbox
            label="Distressed deal"
            checked={values.isDistressed}
            onChange={c => setField('isDistressed', c)}
          />
        </View>
      ) : null}
    </View>
  );
}
