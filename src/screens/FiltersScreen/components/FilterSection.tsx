import type { ReactNode } from 'react';
import { View } from 'react-native';
import { AppText } from '../../../components';

import { styles } from './FilterSection.styles';

type FilterSectionProps = { title: string; children: ReactNode };

export function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <View style={styles.section}>
      <AppText variant="sectionTitle">{title}</AppText>
      {children}
    </View>
  );
}
