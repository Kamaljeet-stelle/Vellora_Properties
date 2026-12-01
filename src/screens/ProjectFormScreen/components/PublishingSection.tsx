import { Pressable, View } from 'react-native';
import { AppText, FormSection, Toggle } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { ProjectFormValues } from '../../../types';
import type { SetProjectField } from '../hooks/useProjectForm';
import { styles } from './PublishingSection.styles';

type ToggleRowProps = {
  label: string;
  hint: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

function ToggleRow({ label, hint, value, onChange }: ToggleRowProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={[
        styles.row,
        { borderColor: colors.border, backgroundColor: colors.background },
      ]}
    >
      <View style={styles.text}>
        <AppText variant="label">{label}</AppText>
        <AppText variant="caption" muted>
          {hint}
        </AppText>
      </View>
      <Toggle value={value} onValueChange={onChange} label={label} />
    </Pressable>
  );
}

type PublishingSectionProps = {
  values: ProjectFormValues;
  setField: SetProjectField;
};

/** "Publishing": show on New Projects + featured card. */
export function PublishingSection({ values, setField }: PublishingSectionProps) {
  return (
    <FormSection title="Publishing">
      <ToggleRow
        label="Show on New Projects"
        hint="Visible to buyers"
        value={values.isActive}
        onChange={v => setField('isActive', v)}
      />
      <ToggleRow
        label="Featured card"
        hint="Shown as the featured project"
        value={values.isFeatured}
        onChange={v => setField('isFeatured', v)}
      />
    </FormSection>
  );
}
