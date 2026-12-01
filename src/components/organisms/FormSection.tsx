import type { ReactNode } from 'react';
import { View } from 'react-native';
import { AppText } from '../atoms';
import { useAppTheme } from '../../theme';
import { styles } from './FormSection.styles';

type FormSectionProps = { title: string; children: ReactNode };

/** Bordered block with an uppercase heading (website form sections). */
export function FormSection({ title, children }: FormSectionProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.section,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <AppText variant="tiny" muted style={styles.title}>
        {title.toUpperCase()}
      </AppText>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

/** Row / flex styles for side-by-side fields inside a FormSection. */
export { styles as formSectionStyles } from './FormSection.styles';
